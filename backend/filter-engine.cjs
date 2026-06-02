function splitTerms(value = '') {
  if (value === null || value === undefined || value === 'null') return [];
  return String(value)
    .split(/\n|,|\|/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function includesAny(text = '', terms = []) {
  if (!terms.length) return true;
  return terms.some((term) => text.toLowerCase().includes(term.toLowerCase()));
}

function includesAll(text = '', terms = []) {
  if (!terms.length) return true;
  return terms.every((term) => text.toLowerCase().includes(term.toLowerCase()));
}

function excludesAll(text = '', terms = []) {
  if (!terms.length) return true;
  return terms.every((term) => !text.toLowerCase().includes(term.toLowerCase()));
}

function buildSourceQuery({ titleInclude = [], descriptionInclude = [] }) {
  return [...titleInclude, ...descriptionInclude].filter(Boolean).join(' ');
}

function filterJobs(jobs, filters) {
  return jobs.filter((job) => (
    includesAll(job.title, filters.titleInclude) &&
    excludesAll(job.title, filters.titleExclude) &&
    includesAny(job.description, filters.descriptionInclude) &&
    excludesAll(job.description, filters.descriptionExclude)
  ));
}

module.exports = {
  buildSourceQuery,
  filterJobs,
  splitTerms
};
