const http = require('http');
const fs = require('fs');
const path = require('path');
const { buildSourceQuery, splitTerms } = require('./backend/filter-engine.cjs');
const { searchArbeitnowJobs } = require('./backend/sources/arbeitnow-source.cjs');
const { createLinkedInProviderClient, searchLinkedInJobs } = require('./backend/sources/linkedin-source.cjs');
const { initializeDatabase, searchJobs, seedDatabase } = require('./backend/jobs-repository.cjs');
const { logEvent } = require('./backend/observability.cjs');
const root = process.cwd();
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};
const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, 'http://127.0.0.1:4173');
  const clean = decodeURIComponent(requestUrl.pathname);
  if (clean === '/api/jobs/search') {
    const filters = {
      titleInclude: splitTerms(requestUrl.searchParams.get('titleInclude')),
      descriptionInclude: splitTerms(requestUrl.searchParams.get('descriptionInclude')),
      countries: splitTerms(requestUrl.searchParams.get('countries')),
      sources: splitTerms(requestUrl.searchParams.get('sources'))
    };
    const sourceQuery = buildSourceQuery(filters);
    const providerClient = createLinkedInProviderClient({
      apiKey: process.env.LINKEDIN_PROVIDER_API_KEY,
      baseUrl: process.env.LINKEDIN_PROVIDER_BASE_URL
    });

    if (providerClient) {
      logEvent('jobs.search.linkedin_provider.requested', { sourceQuery });
      searchLinkedInJobs({
        query: sourceQuery,
        country: filters.countries[0],
        providerClient
      }).then((jobs) => {
        logEvent('jobs.search.linkedin_provider.completed', { count: jobs.length });
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        return res.end(JSON.stringify({
          sourceMode: 'linkedin_provider',
          primarySource: 'LinkedIn',
          sourceQuery,
          filters,
          jobs
        }));
      }).catch((error) => {
        logEvent('jobs.search.linkedin_provider.failed', { error: error.message });
        res.writeHead(502, {'Content-Type': 'application/json; charset=utf-8'});
        return res.end(JSON.stringify({error: error.message}));
      });
      return;
    }

    if (process.env.ARBEITNOW_SOURCE_ENABLED !== 'false') {
      logEvent('jobs.search.arbeitnow.requested', { sourceQuery });
      searchArbeitnowJobs({ limit: Number(process.env.ARBEITNOW_LIMIT || 100) }).then((jobs) => {
        logEvent('jobs.search.arbeitnow.completed', { count: jobs.length });
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        return res.end(JSON.stringify({
          sourceMode: 'arbeitnow_live',
          primarySource: 'Arbeitnow',
          sourceQuery,
          filters,
          jobs
        }));
      }).catch((error) => {
        logEvent('jobs.search.arbeitnow.failed', { error: error.message });
        searchJobs(root, { databaseUrl: process.env.DATABASE_URL }).then(({ jobs, sourceMode }) => {
          logEvent('jobs.search.fallback.completed', { count: jobs.length, sourceQuery, sourceMode });
          res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
          return res.end(JSON.stringify({
            sourceMode: `${sourceMode}_fallback_after_arbeitnow_error`,
            primarySource: 'Arbeitnow',
            sourceQuery,
            filters,
            jobs
          }));
        }).catch((fallbackError) => {
          logEvent('jobs.search.fallback.failed', { error: fallbackError.message });
          res.writeHead(500, {'Content-Type': 'application/json; charset=utf-8'});
          return res.end(JSON.stringify({error: 'Could not load jobs'}));
        });
      });
      return;
    }

    searchJobs(root, { databaseUrl: process.env.DATABASE_URL }).then(({ jobs, sourceMode }) => {
      logEvent('jobs.search.completed', { count: jobs.length, sourceQuery, sourceMode });
      res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
      return res.end(JSON.stringify({
        sourceMode,
        primarySource: 'LinkedIn',
        sourceQuery,
        filters,
        jobs
      }));
    }).catch((error) => {
      logEvent('jobs.search.failed', { error: error.message });
      res.writeHead(500, {'Content-Type': 'application/json; charset=utf-8'});
      return res.end(JSON.stringify({error: 'Could not load jobs'}));
    });
    return;
  }
  if (clean === '/api/sources/linkedin/status') {
    const ready = Boolean(process.env.LINKEDIN_PROVIDER_API_KEY && process.env.LINKEDIN_PROVIDER_BASE_URL);
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    return res.end(JSON.stringify({
      source: 'LinkedIn',
      status: ready ? 'ready' : 'credentials_required',
      mode: 'official_or_approved_provider',
      message: ready
        ? 'LinkedIn provider configuration is present.'
        : 'LinkedIn can be used as the first source after official Talent Solutions access or an approved provider/API key is configured.',
      normalizedFields: ['title', 'company', 'country', 'city', 'source', 'language', 'description', 'url']
    }));
  }
  if (clean === '/api/sources/arbeitnow/status') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    return res.end(JSON.stringify({
      source: 'Arbeitnow',
      status: process.env.ARBEITNOW_SOURCE_ENABLED === 'false' ? 'disabled' : 'ready',
      mode: 'public_api',
      message: 'Arbeitnow public job board API is configured as the first live source.',
      normalizedFields: ['title', 'company', 'country', 'city', 'source', 'language', 'description', 'url']
    }));
  }
  const file = clean === '/' ? 'index.html' : clean.replace(/^\//, '');
  const full = path.join(root, file);
  if (!full.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type': types[path.extname(full)] || 'application/octet-stream'});
    res.end(data);
  });
});
async function bootstrap() {
  if (process.env.DATABASE_URL) {
    try {
      await initializeDatabase(root, process.env.DATABASE_URL);
      await seedDatabase(root, process.env.DATABASE_URL);
      logEvent('database.bootstrap.completed');
    } catch (error) {
      logEvent('database.bootstrap.failed', { error: error.message });
    }
  }

  const host = process.env.HOST || '0.0.0.0';
  server.listen(port, host, () => console.log(`http://${host}:${port}`));
}

bootstrap();
