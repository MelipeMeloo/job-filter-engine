create extension if not exists pgcrypto;

create table if not exists jobs (
  id text primary key,
  source text not null,
  source_job_id text,
  title text not null,
  company text,
  country text,
  city text,
  language text,
  description text not null,
  url text,
  published_at timestamptz,
  fetched_at timestamptz not null default now(),
  fingerprint text not null,
  raw_payload jsonb
);

create index if not exists jobs_source_idx on jobs (source);
create index if not exists jobs_country_idx on jobs (country);
create index if not exists jobs_fetched_at_idx on jobs (fetched_at desc);
create index if not exists jobs_fingerprint_idx on jobs (fingerprint);

create table if not exists user_presets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title_include text[] not null default '{}',
  title_exclude text[] not null default '{}',
  description_include text[] not null default '{}',
  description_exclude text[] not null default '{}',
  countries text[] not null default '{}',
  sources text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists source_runs (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  status text not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  fetched_count integer not null default 0,
  inserted_count integer not null default 0,
  updated_count integer not null default 0,
  error_message text
);
