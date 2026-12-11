#!/usr/bin/env node
// Public LIVE monitoring only. Never submits leads, emails, payments or account data.
import { writeFile } from 'node:fs/promises';

// Exact checked-out revision for read-only production freshness proof.
const expectedRevision = (process.env.GITHUB_SHA ?? process.env.SOURCE_COMMIT ?? '').trim().toLowerCase();

const BASE = [
  {
    id: 'mielaissa-apex',
    url: 'https://mielaissa.ca/',
    expectedHost: ['mielaissa.ca', 'www.mielaissa.ca'],
    expect: (html) => /Bonjour, notre serveur a déménagé/i.test(html)
      && /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: 'static moved notice and TAKATAK transfer link',
  },
  {
    id: 'mielaissa-www',
    url: 'https://www.mielaissa.ca/',
    expectedHost: ['mielaissa.ca', 'www.mielaissa.ca'],
    expect: (html) => /Bonjour, notre serveur a déménagé/i.test(html)
      && /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: 'static moved notice and TAKATAK transfer link',
  },
  {
    id: 'ocarina-apex',
    url: 'https://ocarinaspa.ca/',
    expectedHost: ['ocarinaspa.ca', 'www.ocarinaspa.ca'],
    expect: (html) => /id=["']migration-notice-title["']/.test(html)
      && /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: 'approved Ocarina migration notice and TAKATAK transfer link',
  },
  {
    id: 'ocarina-www',
    url: 'https://www.ocarinaspa.ca/',
    expectedHost: ['ocarinaspa.ca', 'www.ocarinaspa.ca'],
    expect: (html) => /id=["']migration-notice-title["']/.test(html)
      && /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: 'approved Ocarina migration notice and TAKATAK transfer link',
  },
  {
    id: 'ocarina-release-revision',
    url: 'https://ocarinaspa.ca/ocarina-release.json',
    expectedHost: ['ocarinaspa.ca', 'www.ocarinaspa.ca'],
    noStore: true,
    observe: (body) => {
      try {
        const revision = String(JSON.parse(body)?.revision ?? '').toLowerCase();
        return /^[a-f0-9]{40}$/.test(revision) ? revision : null;
      } catch {
        return null;
      }
    },
    expect: (body) => {
      if (!/^[a-f0-9]{40}$/.test(expectedRevision)) return false;
      try {
        return JSON.parse(body)?.revision === expectedRevision;
      } catch {
        return false;
      }
    },
    condition: `uncached release manifest matches source revision ${expectedRevision || '(missing GITHUB_SHA)'}`,
  },
  {
    id: 'ocarina-services',
    url: 'https://ocarinaspa.ca/services',
    expectedHost: ['ocarinaspa.ca', 'www.ocarinaspa.ca'],
    expect: (html) => /spa/i.test(html),
    condition: 'emergency service page still available',
  },
  {
    id: 'takatak-transfer',
    url: 'https://takatak.ca/transfert',
    expectedHost: ['takatak.ca', 'www.takatak.ca'],
    expect: (html) => /<form\b/i.test(html)
      && /(?:Demander mon transfert|Request my transfer|Envoyer ma demande de transfert|Send my transfer request)/i.test(html)
      && /(?:Nom de domaine concerné|Domain name)/i.test(html),
    condition: 'public FR/EN transfer intake page renders an actual form',
  },
];

const rows = [];
for (const check of BASE) {
  const started = Date.now();
  let ok = false;
  let reason = 'unknown';
  let status = null;
  let finalHost = null;
  let observedRevision = null;
  try {
    const response = await fetch(check.url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
      headers: { 'user-agent': 'TAKATAK-Live-Notice-Monitor/1.0', 'cache-control': 'no-cache' },
    });
    status = response.status;
    finalHost = new URL(response.url).hostname.toLowerCase();
    if (!check.expectedHost.includes(finalHost)) {
      reason = 'unexpected redirect host';
    } else if (status !== 200) {
      reason = `unexpected HTTP ${status}`;
    } else {
      const body = (await response.text()).replace(/(?:&nbsp;|&#160;|\u00a0)/gi, ' ');
      observedRevision = typeof check.observe === 'function' ? check.observe(body) : null;
      const cacheOk = !check.noStore || /\bno-store\b/i.test(response.headers.get('cache-control') ?? '');
      ok = cacheOk && check.expect(body);
      reason = !cacheOk ? 'release manifest missing no-store cache policy'
        : ok ? 'expected live content found'
        : observedRevision ? `revision mismatch: live ${observedRevision}, expected ${expectedRevision}`
        : `missing ${check.condition}`;
    }
  } catch (error) {
    reason = error instanceof Error ? error.name : 'network error';
  }
  const row = { id: check.id, url: check.url, ok, status, finalHost, observedRevision, reason, elapsedMs: Date.now() - started };
  rows.push(row);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${check.id}: ${reason} (${status ?? 'no HTTP response'})`);
  if (!ok) console.error(`::error title=Live transfer check failed::${check.id}: ${reason}`);
}

const checkedAt = new Date().toISOString();
const report = { checkedAt, scope: 'public HTTP/content plus exact uncached Ocarina source revision; no lead, payment, database or provider certification', checks: rows };
await writeFile('live-transfer-report.json', JSON.stringify(report, null, 2) + '\n', 'utf8');
if (process.env.GITHUB_STEP_SUMMARY) {
  const summary = [
    `### Public migration notices — ${checkedAt}`,
    '',
    '| Check | HTTP | Result | Reason |',
    '| --- | --- | --- | --- |',
    ...rows.map(r => `| ${r.id} | ${r.status ?? '—'} | ${r.ok ? 'PASS' : 'FAIL'} | ${r.reason} |`),
    '',
    '> This probe never submits a lead, verifies database access, or certifies payments.',
    '',
  ].join('\n');
  const { appendFile } = await import('node:fs/promises');
  await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
}
if (rows.some(row => !row.ok)) process.exitCode = 1;
