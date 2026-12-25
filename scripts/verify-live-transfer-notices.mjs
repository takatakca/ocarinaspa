#!/usr/bin/env node
// Public LIVE monitoring only. Never submits leads, emails, payments or account data.
import { writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

// Exact checked-out revision for read-only production freshness proof.
const expectedRevision = (process.env.GITHUB_SHA ?? process.env.SOURCE_COMMIT ?? "")
  .trim()
  .toLowerCase();

// A documentation-only commit does not change the deployed application bundle.
// Accept an older live marker only when it is an ancestor and every intervening
// file is non-runtime documentation or this public monitor's own infrastructure.
// Any application, dependency, migration, config, or asset change remains a hard FAIL.
function isNonApplicationPath(path) {
  return (
    path === "WORKLOG.md" ||
    (path.startsWith("docs/") && path.endsWith(".md")) ||
    path === ".github/workflows/live-transfer-notices.yml" ||
    path === "scripts/verify-live-transfer-notices.mjs"
  );
}

function assessLiveRevision(body) {
  let liveRevision = null;
  try {
    const value = String(JSON.parse(body)?.revision ?? "").toLowerCase();
    if (/^[a-f0-9]{40}$/.test(value)) liveRevision = value;
  } catch {
    // Handled as a failed release marker below.
  }
  if (!liveRevision)
    return {
      ok: false,
      observedRevision: null,
      reason: "release manifest missing a valid 40-character revision",
    };
  if (!/^[a-f0-9]{40}$/.test(expectedRevision)) {
    return {
      ok: false,
      observedRevision: liveRevision,
      reason: "monitor has no valid expected GitHub revision",
    };
  }
  if (liveRevision === expectedRevision) {
    return { ok: true, observedRevision: liveRevision, reason: "exact source revision match" };
  }
  try {
    execFileSync("git", ["merge-base", "--is-ancestor", liveRevision, expectedRevision], {
      stdio: "ignore",
    });
    const changedPaths = execFileSync(
      "git",
      ["diff", "--name-only", `${liveRevision}..${expectedRevision}`],
      { encoding: "utf8" },
    )
      .split(/\r?\n/)
      .filter(Boolean);
    if (changedPaths.length > 0 && changedPaths.every(isNonApplicationPath)) {
      return {
        ok: true,
        observedRevision: liveRevision,
        reason: `application source unchanged since live revision ${liveRevision}; later commits are documentation/monitor-only: ${changedPaths.join(", ")}`,
      };
    }
    const applicationPaths = changedPaths.filter((path) => !isNonApplicationPath(path));
    return {
      ok: false,
      observedRevision: liveRevision,
      reason: `application revision mismatch: live ${liveRevision}, expected ${expectedRevision}; changed application paths: ${applicationPaths.join(", ") || "(none; revision history differs)"}`,
    };
  } catch {
    return {
      ok: false,
      observedRevision: liveRevision,
      reason: `revision comparison unavailable: live ${liveRevision} is not a known ancestor of expected ${expectedRevision} or Git history is incomplete`,
    };
  }
}

const BASE = [
  {
    id: "mielaissa-apex",
    url: "https://mielaissa.ca/",
    expectedHost: ["mielaissa.ca", "www.mielaissa.ca"],
    expect: (html) =>
      /Bonjour, notre serveur a déménagé/i.test(html) &&
      /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: "static moved notice and TAKATAK transfer link",
  },
  {
    id: "mielaissa-www",
    url: "https://www.mielaissa.ca/",
    expectedHost: ["mielaissa.ca", "www.mielaissa.ca"],
    expect: (html) =>
      /Bonjour, notre serveur a déménagé/i.test(html) &&
      /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: "static moved notice and TAKATAK transfer link",
  },
  {
    id: "ocarina-apex",
    url: "https://ocarinaspa.ca/",
    expectedHost: ["ocarinaspa.ca", "www.ocarinaspa.ca"],
    expect: (html) =>
      /id=["']migration-notice-title["']/.test(html) &&
      /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: "approved Ocarina migration notice and TAKATAK transfer link",
  },
  {
    id: "ocarina-www",
    url: "https://www.ocarinaspa.ca/",
    expectedHost: ["ocarinaspa.ca", "www.ocarinaspa.ca"],
    expect: (html) =>
      /id=["']migration-notice-title["']/.test(html) &&
      /https:\/\/takatak\.ca\/transfert/i.test(html),
    condition: "approved Ocarina migration notice and TAKATAK transfer link",
  },
  {
    id: "ocarina-release-revision",
    url: "https://ocarinaspa.ca/ocarina-release.json",
    expectedHost: ["ocarinaspa.ca", "www.ocarinaspa.ca"],
    noStore: true,
    assess: assessLiveRevision,
    condition: `uncached release manifest matches current application source at ${expectedRevision || "(missing GITHUB_SHA)"}`,
  },
  {
    id: "ocarina-public-phone",
    url: "https://ocarinaspa.ca/contact",
    expectedHost: ["ocarinaspa.ca", "www.ocarinaspa.ca"],
    expect: (html) => /819-913-7727/.test(html) && /tel:\+18199137727/i.test(html),
    condition:
      "current public phone 819-913-7727 is visible and linked to the unchanged telephone number",
  },
  {
    id: "ocarina-en-overview",
    url: "https://ocarinaspa.ca/en",
    expectedHost: ["ocarinaspa.ca", "www.ocarinaspa.ca"],
    expect: (html) =>
      /Language note:/i.test(html) &&
      /account or payment workflows may still be in French/i.test(html),
    condition: "English landing page visibly discloses overview-only language scope",
  },
  {
    id: "ocarina-es-overview",
    url: "https://ocarinaspa.ca/es",
    expectedHost: ["ocarinaspa.ca", "www.ocarinaspa.ca"],
    expect: (html) =>
      /Nota sobre el idioma:/i.test(html) &&
      /procesos de cuenta o pago pueden seguir en francés/i.test(html),
    condition: "Spanish landing page visibly discloses overview-only language scope",
  },
  {
    id: "ocarina-services",
    url: "https://ocarinaspa.ca/services",
    expectedHost: ["ocarinaspa.ca", "www.ocarinaspa.ca"],
    expect: (html) => /spa/i.test(html),
    condition: "emergency service page still available",
  },
  {
    id: "takatak-transfer",
    url: "https://takatak.ca/transfert",
    expectedHost: ["takatak.ca", "www.takatak.ca"],
    expect: (html) =>
      /<form\b/i.test(html) &&
      /(?:Demander mon transfert|Request my transfer|Envoyer ma demande de transfert|Send my transfer request)/i.test(
        html,
      ) &&
      /(?:Nom de domaine concerné|Domain name)/i.test(html),
    condition: "public FR/EN transfer intake page renders an actual form",
  },
];

const rows = [];
for (const check of BASE) {
  const started = Date.now();
  let ok = false;
  let reason = "unknown";
  let status = null;
  let finalHost = null;
  let observedRevision = null;
  try {
    const response = await fetch(check.url, {
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      headers: { "user-agent": "TAKATAK-Live-Notice-Monitor/1.0", "cache-control": "no-cache" },
    });
    status = response.status;
    finalHost = new URL(response.url).hostname.toLowerCase();
    if (!check.expectedHost.includes(finalHost)) {
      reason = "unexpected redirect host";
    } else if (status !== 200) {
      reason = `unexpected HTTP ${status}`;
    } else {
      const body = (await response.text()).replace(/(?:&nbsp;|&#160;|\u00a0)/gi, " ");
      const cacheOk =
        !check.noStore || /\bno-store\b/i.test(response.headers.get("cache-control") ?? "");
      const assessment =
        typeof check.assess === "function"
          ? check.assess(body)
          : (() => {
              const contentMatches = check.expect(body);
              return {
                ok: contentMatches,
                observedRevision: null,
                reason: contentMatches
                  ? "expected live content found"
                  : `missing ${check.condition}`,
              };
            })();
      observedRevision = assessment.observedRevision ?? null;
      ok = cacheOk && assessment.ok;
      reason = !cacheOk ? "release manifest missing no-store cache policy" : assessment.reason;
    }
  } catch (error) {
    const name =
      error instanceof Error && /^(?:TypeError|Error|AbortError|TimeoutError)$/.test(error.name)
        ? error.name
        : "network error";
    const code = error?.cause?.code ?? error?.code;
    // Report only known transport codes, never raw messages, URLs or credentials.
    const known =
      /^(?:EAI_AGAIN|ENOTFOUND|ECONNRESET|ECONNREFUSED|ETIMEDOUT|EHOSTUNREACH|ENETUNREACH|UND_ERR_CONNECT_TIMEOUT|UND_ERR_HEADERS_TIMEOUT|UND_ERR_BODY_TIMEOUT|UND_ERR_SOCKET|CERT_HAS_EXPIRED|UNABLE_TO_VERIFY_LEAF_SIGNATURE|ERR_TLS_CERT_ALTNAME_INVALID)$/;
    reason = typeof code === "string" && known.test(code) ? `${name} (${code})` : name;
  }
  const row = {
    id: check.id,
    url: check.url,
    ok,
    status,
    finalHost,
    observedRevision,
    reason,
    elapsedMs: Date.now() - started,
  };
  rows.push(row);
  console.log(`${ok ? "PASS" : "FAIL"} ${check.id}: ${reason} (${status ?? "no HTTP response"})`);
  if (!ok) console.error(`::error title=Live transfer check failed::${check.id}: ${reason}`);
}

const checkedAt = new Date().toISOString();
const report = {
  checkedAt,
  scope:
    "public HTTP/content plus exact or documentation-only-equivalent uncached Ocarina source revision; no lead, payment, database or provider certification",
  checks: rows,
};
await writeFile("live-transfer-report.json", JSON.stringify(report, null, 2) + "\n", "utf8");
if (process.env.GITHUB_STEP_SUMMARY) {
  const summary = [
    `### Public migration notices — ${checkedAt}`,
    "",
    "| Check | HTTP | Result | Reason |",
    "| --- | --- | --- | --- |",
    ...rows.map(
      (r) => `| ${r.id} | ${r.status ?? "—"} | ${r.ok ? "PASS" : "FAIL"} | ${r.reason} |`,
    ),
    "",
    "> This probe never submits a lead, verifies database access, or certifies payments.",
    "",
  ].join("\n");
  const { appendFile } = await import("node:fs/promises");
  await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
}
if (rows.some((row) => !row.ok)) process.exitCode = 1;
