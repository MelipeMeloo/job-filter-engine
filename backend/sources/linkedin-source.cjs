function normalizeLinkedInJob(rawJob, index = 0) {
  return {
    id: rawJob.id || rawJob.job_id || `linkedin-${Date.now()}-${index}`,
    title: rawJob.title || rawJob.jobTitle || '',
    company: rawJob.company || rawJob.companyName || '',
    country: rawJob.country || rawJob.locationCountry || '',
    city: rawJob.city || rawJob.locationCity || rawJob.location || '',
    source: 'LinkedIn',
    language: rawJob.language || 'EN',
    score: rawJob.score || null,
    description: rawJob.description || rawJob.jobDescription || '',
    url: rawJob.url || rawJob.applyUrl || rawJob.linkedinUrl || '#'
  };
}

async function searchLinkedInJobs({ query, country, providerClient }) {
  if (!providerClient) {
    throw new Error('LinkedIn source needs official LinkedIn access or an approved provider client.');
  }

  const rawJobs = await providerClient.searchJobs({ query, country });
  return rawJobs.map(normalizeLinkedInJob).filter((job) => job.title && job.description);
}

function createLinkedInProviderClient({ apiKey, baseUrl }) {
  if (!apiKey || !baseUrl) return null;

  return {
    async searchJobs({ query, country }) {
      const url = new URL('/jobs/search', baseUrl);
      if (query) url.searchParams.set('q', query);
      if (country) url.searchParams.set('country', country);

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json'
        }
      });
      if (!response.ok) {
        throw new Error(`LinkedIn provider failed: ${response.status}`);
      }
      const payload = await response.json();
      return Array.isArray(payload.jobs) ? payload.jobs : payload.results || [];
    }
  };
}

module.exports = {
  createLinkedInProviderClient,
  normalizeLinkedInJob,
  searchLinkedInJobs
};
