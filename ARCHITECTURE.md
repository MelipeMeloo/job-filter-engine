# Job Filter Engine Architecture

Goal: start lean, but keep the system shaped like a future large-scale search platform.

## Product Model

Job Filter Engine is not just a static job board. It is a job-search aggregation and filtering platform:

1. Source ingestion pulls jobs from approved sources.
2. Normalization converts each source into one canonical job model.
3. Deduplication merges repeated jobs across sources.
4. Filtering and ranking turns broad source results into user-relevant opportunities.
5. Search UI lets users control title, description, country, source, and exclusion rules.

## Target Architecture

```text
Web App
  |
  | HTTPS
  v
API Gateway / Backend
  |
  |-- Jobs Search API
  |-- Filter Engine
  |-- User Presets API
  |-- Source Status API
  |
  +--> PostgreSQL
  +--> Redis / Cache
  +--> Queue
          |
          v
      Source Workers
        |-- LinkedIn adapter
        |-- Indeed adapter
        |-- EURES adapter
        |-- Adzuna adapter
        |-- Company career page adapter
```

## Canonical Job Model

Every source must normalize into this shape:

```json
{
  "id": "source-stable-id",
  "source": "LinkedIn",
  "sourceJobId": "123",
  "title": "SAP ABAP Consultant",
  "company": "Company Name",
  "country": "Germany",
  "city": "Berlin",
  "language": "EN",
  "description": "Full description",
  "url": "https://...",
  "publishedAt": "2026-06-02T00:00:00.000Z",
  "fetchedAt": "2026-06-02T00:00:00.000Z",
  "fingerprint": "dedupe-hash"
}
```

## Scale Path

### Phase 1: MVP

- One Node.js backend
- One static frontend
- Seed data until LinkedIn/provider access exists
- `/api/jobs/search` as the stable frontend contract
- Render or Railway deployment

### Phase 2: Real Data

- PostgreSQL for jobs and presets
- Source workers scheduled every few hours
- LinkedIn first source through official/approved access
- Deduplication by title, company, country, city, source URL
- Query cache for common searches

### Phase 3: Growth

- Dockerized services
- Redis cache
- Queue-based ingestion
- Observability: logs, metrics, traces
- Rate limits per source
- Search indexes

### Phase 4: Skyscanner-Style Scale

- AWS
- ECS or Kubernetes
- PostgreSQL/RDS
- Redis/ElastiCache
- SQS/EventBridge or Kafka
- S3 for raw source payload archives
- OpenTelemetry
- Multi-region read path if traffic requires it

## Service Boundaries

Keep these separations even in the MVP:

- `frontend`: UI only
- `api`: request/response backend
- `sources`: source-specific adapters
- `filter-engine`: filtering/ranking logic
- `workers`: scheduled ingestion
- `data`: persistence and migrations

## Source Policy

Do not scrape sites in a fragile or non-compliant way.

Sources must be one of:

- Official API
- Approved partner/provider API
- Explicit customer-provided export
- Public API with clear terms

LinkedIn starts as the primary source target, but it requires official LinkedIn Talent Solutions access or an approved provider.

## Deployment Principle

The same app should run in:

```text
local dev -> Render/Railway -> Docker -> AWS ECS/Kubernetes
```

Avoid platform lock-in:

- Environment variables for config
- Standard Node.js HTTP server
- Standard PostgreSQL
- Clear source adapters
- Dockerfile-ready layout

