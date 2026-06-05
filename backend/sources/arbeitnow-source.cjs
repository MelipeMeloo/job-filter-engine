function stripHtml(value = '') {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferCountry(rawJob) {
  const text = [
    rawJob.location,
    rawJob.title,
    rawJob.description,
    rawJob.url
  ].filter(Boolean).join(' ').toLowerCase();

  const countryMatches = [
    ['Germany', ['germany', 'deutschland', 'berlin', 'munich', 'hamburg', 'frankfurt', 'cologne', 'stuttgart', 'dusseldorf']],
    ['Austria', ['austria', 'vienna', 'wien']],
    ['Netherlands', ['netherlands', 'amsterdam', 'rotterdam', 'utrecht']],
    ['United Kingdom', ['united kingdom', 'uk', 'london', 'manchester']],
    ['Ireland', ['ireland', 'dublin']],
    ['France', ['france', 'paris']],
    ['Poland', ['poland', 'warsaw', 'krakow']],
    ['Spain', ['spain', 'madrid', 'barcelona']],
    ['Portugal', ['portugal', 'lisbon']],
    ['Italy', ['italy', 'milan', 'rome']],
    ['Switzerland', ['switzerland', 'zurich', 'geneva']]
  ];

  const match = countryMatches.find(([, needles]) => needles.some((needle) => text.includes(needle)));
  if (match) return match[0];
  return rawJob.remote ? 'Europe' : 'Germany';
}

function normalizeArbeitnowJob(rawJob, index = 0) {
  const description = stripHtml(rawJob.description || '');
  const createdAt = rawJob.created_at ? Number(rawJob.created_at) * 1000 : Date.now();
  return {
    id: rawJob.slug || `arbeitnow-${createdAt}-${index}`,
    title: rawJob.title || '',
    company: rawJob.company_name || '',
    country: inferCountry(rawJob),
    city: rawJob.location || (rawJob.remote ? 'Remote' : ''),
    source: 'Arbeitnow',
    language: 'EN',
    score: null,
    description,
    url: rawJob.url || '#',
    publishedAt: new Date(createdAt).toISOString()
  };
}

async function searchArbeitnowJobs({ limit = 100 } = {}) {
  const response = await fetch('https://www.arbeitnow.com/api/job-board-api', {
    headers: { Accept: 'application/json' }
  });
  if (!response.ok) {
    throw new Error(`Arbeitnow failed: ${response.status}`);
  }

  const payload = await response.json();
  const rawJobs = Array.isArray(payload.data) ? payload.data : [];
  return rawJobs
    .slice(0, limit)
    .map(normalizeArbeitnowJob)
    .filter((job) => job.title && job.description && job.url);
}

module.exports = {
  normalizeArbeitnowJob,
  searchArbeitnowJobs
};
