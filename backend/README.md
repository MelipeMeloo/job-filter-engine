# Backend Source Plan

First live source: Arbeitnow.

Arbeitnow is connected through its public job board API:

```text
https://www.arbeitnow.com/api/job-board-api
```

It does not require an API key for the current MVP. The server normalizes Arbeitnow jobs into the common job format and uses it before the Postgres/seed fallback.

LinkedIn remains the first target premium source.

LinkedIn should be connected through one of these compliant paths:

1. Official LinkedIn Talent Solutions / approved partner access.
2. An approved third-party jobs API provider with clear terms, attribution, rate limits, and an API key.
3. Manual LinkedIn export/import into the existing JSON/CSV importer while API access is pending.

The frontend filter engine expects normalized jobs:

```json
{
  "title": "SAP ABAP Consultant",
  "company": "Company",
  "country": "Germany",
  "city": "Berlin",
  "source": "LinkedIn",
  "language": "EN",
  "description": "Full job description...",
  "url": "https://..."
}
```

Source adapters live under `backend/sources`. Arbeitnow works without credentials. Once LinkedIn credentials/provider access exists, only `providerClient.searchJobs()` needs to be wired.

## Current API

```text
GET /api/jobs/search
```

Supported query params:

- `titleInclude`: pipe-separated terms, for example `SAP|ABAP|Consultant`
- `descriptionInclude`: pipe-separated terms, for example `visa sponsorship|relocation|English`
- `countries`: pipe-separated country list
- `sources`: pipe-separated source list

The server now tries sources in this order:

1. LinkedIn approved provider, when credentials exist.
2. Arbeitnow public API.
3. Postgres/seed fallback.

Typical live response:

```json
{
  "sourceMode": "arbeitnow_live",
  "primarySource": "Arbeitnow",
  "sourceQuery": "SAP ABAP Consultant visa sponsorship relocation English",
  "jobs": []
}
```

To connect an approved LinkedIn provider, set:

```env
LINKEDIN_PROVIDER_API_KEY=...
LINKEDIN_PROVIDER_BASE_URL=https://provider.example.com
```

Then `server.cjs` will call `searchLinkedInJobs()` instead of the seed data fallback.

## Scale-First Decision

This project should start small but avoid dead-end choices.

Current deployment can run as one Node.js service, but the code is organized around future service boundaries:

- Source adapters live under `backend/sources`.
- Search/filter helpers live in `backend/filter-engine.cjs`.
- Data access belongs in repository modules.
- Observability emits structured JSON logs.
- Docker and Compose are included so the same service can later move to AWS ECS or Kubernetes.

Recommended path:

1. Run MVP as one service.
2. Add PostgreSQL using `backend/db/schema.sql`.
3. Add scheduled ingestion workers.
4. Add Redis/queue when source volume grows.
5. Containerize and move to AWS ECS/Kubernetes when traffic and operational needs justify it.
