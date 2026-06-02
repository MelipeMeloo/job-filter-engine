const fs = require('fs');
const path = require('path');
const net = require('net');

function loadSeedJobs(rootDir) {
  const raw = fs.readFileSync(path.join(rootDir, 'backend', 'data', 'seed-jobs.json'), 'utf8');
  return JSON.parse(raw);
}

function parseDatabaseUrl(databaseUrl) {
  const url = new URL(databaseUrl);
  return {
    host: url.hostname,
    port: Number(url.port || 5432),
    database: url.pathname.replace(/^\//, ''),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password)
  };
}

function escapeLiteral(value) {
  if (value === null || value === undefined) return 'NULL';
  return `'${String(value).replace(/'/g, "''")}'`;
}

function encodeStartupMessage(params) {
  const parts = [];
  for (const [key, value] of Object.entries(params)) {
    parts.push(Buffer.from(`${key}\0${value}\0`));
  }
  parts.push(Buffer.from('\0'));
  const body = Buffer.concat([Buffer.alloc(4), ...parts]);
  body.writeInt32BE(196608, 0);
  const message = Buffer.concat([Buffer.alloc(4), body]);
  message.writeInt32BE(message.length, 0);
  return message;
}

function encodePasswordMessage(password) {
  const body = Buffer.from(`${password}\0`);
  const message = Buffer.concat([Buffer.from('p'), Buffer.alloc(4), body]);
  message.writeInt32BE(body.length + 4, 1);
  return message;
}

function encodeQuery(sql) {
  const body = Buffer.from(`${sql}\0`);
  const message = Buffer.concat([Buffer.from('Q'), Buffer.alloc(4), body]);
  message.writeInt32BE(body.length + 4, 1);
  return message;
}

function encodeTerminate() {
  const message = Buffer.concat([Buffer.from('X'), Buffer.alloc(4)]);
  message.writeInt32BE(4, 1);
  return message;
}

function readCString(buffer, start) {
  const end = buffer.indexOf(0, start);
  return {
    value: buffer.subarray(start, end).toString('utf8'),
    next: end + 1
  };
}

function parseDataRow(buffer, fields) {
  let offset = 0;
  const count = buffer.readInt16BE(offset);
  offset += 2;
  const row = {};
  for (let i = 0; i < count; i += 1) {
    const length = buffer.readInt32BE(offset);
    offset += 4;
    if (length === -1) {
      row[fields[i]] = null;
    } else {
      row[fields[i]] = buffer.subarray(offset, offset + length).toString('utf8');
      offset += length;
    }
  }
  return row;
}

function queryPostgres(databaseUrl, sql) {
  const config = parseDatabaseUrl(databaseUrl);
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host: config.host, port: config.port });
    let buffer = Buffer.alloc(0);
    let fields = [];
    const rows = [];
    let authenticated = false;
    let querySent = false;

    function sendQueryIfReady() {
      if (authenticated && !querySent) {
        querySent = true;
        socket.write(encodeQuery(sql));
      }
    }

    socket.on('connect', () => {
      socket.write(encodeStartupMessage({
        user: config.user,
        database: config.database,
        client_encoding: 'UTF8'
      }));
    });

    socket.on('data', (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      while (buffer.length >= 5) {
        const type = String.fromCharCode(buffer[0]);
        const length = buffer.readInt32BE(1);
        if (buffer.length < length + 1) break;
        const body = buffer.subarray(5, length + 1);
        buffer = buffer.subarray(length + 1);

        if (type === 'R') {
          const authType = body.readInt32BE(0);
          if (authType === 0) {
            authenticated = true;
          } else if (authType === 3) {
            socket.write(encodePasswordMessage(config.password));
          } else {
            reject(new Error(`Unsupported Postgres auth type: ${authType}`));
            socket.destroy();
          }
        } else if (type === 'S' || type === 'K') {
          // ParameterStatus / BackendKeyData
        } else if (type === 'Z') {
          if (!querySent) sendQueryIfReady();
          else {
            socket.write(encodeTerminate());
            resolve(rows);
            socket.end();
          }
        } else if (type === 'T') {
          fields = [];
          let offset = 2;
          const fieldCount = body.readInt16BE(0);
          for (let i = 0; i < fieldCount; i += 1) {
            const name = readCString(body, offset);
            fields.push(name.value);
            offset = name.next + 18;
          }
        } else if (type === 'D') {
          rows.push(parseDataRow(body, fields));
        } else if (type === 'E') {
          reject(new Error(body.toString('utf8')));
          socket.destroy();
        }
      }
    });

    socket.on('error', reject);
  });
}

function jobToSql(job) {
  const fingerprint = `${job.title}|${job.company}|${job.country}|${job.city}`.toLowerCase();
  return `(
    ${escapeLiteral(String(job.id))},
    ${escapeLiteral(job.source)},
    ${escapeLiteral(String(job.id))},
    ${escapeLiteral(job.title)},
    ${escapeLiteral(job.company)},
    ${escapeLiteral(job.country)},
    ${escapeLiteral(job.city)},
    ${escapeLiteral(job.language)},
    ${escapeLiteral(job.description)},
    ${escapeLiteral(job.url)},
    ${escapeLiteral(fingerprint)},
    ${escapeLiteral(JSON.stringify(job))}
  )`;
}

async function initializeDatabase(rootDir, databaseUrl) {
  const schema = fs.readFileSync(path.join(rootDir, 'backend', 'db', 'schema.sql'), 'utf8');
  await queryPostgres(databaseUrl, schema);
}

async function seedDatabase(rootDir, databaseUrl) {
  const jobs = loadSeedJobs(rootDir);
  if (!jobs.length) return;
  const values = jobs.map(jobToSql).join(',');
  await queryPostgres(databaseUrl, `
    insert into jobs (
      id, source, source_job_id, title, company, country, city, language,
      description, url, fingerprint, raw_payload
    )
    values ${values}
    on conflict (id) do update set
      source = excluded.source,
      title = excluded.title,
      company = excluded.company,
      country = excluded.country,
      city = excluded.city,
      language = excluded.language,
      description = excluded.description,
      url = excluded.url,
      fingerprint = excluded.fingerprint,
      raw_payload = excluded.raw_payload,
      fetched_at = now();
  `);
}

function rowToJob(row) {
  return {
    id: row.id,
    title: row.title,
    company: row.company,
    country: row.country,
    city: row.city,
    source: row.source,
    language: row.language,
    score: row.raw_payload ? JSON.parse(row.raw_payload).score : null,
    description: row.description,
    url: row.url || '#'
  };
}

async function searchJobs(rootDir, { databaseUrl } = {}) {
  if (!databaseUrl) {
    return {
      sourceMode: 'seed_until_database',
      jobs: loadSeedJobs(rootDir)
    };
  }
  const rows = await queryPostgres(databaseUrl, `
    select id, source, title, company, country, city, language, description, url, raw_payload::text as raw_payload
    from jobs
    order by fetched_at desc
    limit 500;
  `);
  return {
    sourceMode: 'postgres',
    jobs: rows.map(rowToJob)
  };
}

module.exports = {
  initializeDatabase,
  loadSeedJobs,
  queryPostgres,
  searchJobs,
  seedDatabase
};
