// The body of the draft docs PR that .github/workflows/box-release.yml opens for new box releases (DOCS10).
//
// It compares the releases file before the sync (argument 1) with the file after it (src/data/releases.json),
// and for each new release lists the truchsess PRs since the release before it, each with its
// "For the user docs" section as a checklist. The truchsess repository is public, so this needs no key;
// GITHUB_TOKEN, when set, only raises the rate limit.
//
//   node scripts/release-pr-body.mjs <releases.json before the sync>   prints the PR body
import { readFileSync } from 'node:fs';

const REPO = 'https://api.github.com/repos/oldschool-ag/truchsess';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'truchsess-docs' };

async function api(path) {
  let response = null;
  if (process.env.GITHUB_TOKEN) {
    response = await fetch(`${REPO}${path}`, { headers: { ...headers, Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }, signal: AbortSignal.timeout(20000) });
  }
  // the repository is public: a token that does not fit it is not needed
  if (!response || response.status === 401 || response.status === 403) response = await fetch(`${REPO}${path}`, { headers, signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`);
  return response.json();
}

// the "## For the user docs" section of a truchsess PR body, up to the next heading or rule
export function userDocsSection(body) {
  const text = String(body || '').replace(/\r\n/g, '\n');
  const start = text.search(/^#{1,3}\s*For the user docs\s*$/im);
  if (start < 0) return '';
  const rest = text.slice(start).split('\n').slice(1);
  const kept = [];
  for (const line of rest) {
    if (/^#{1,3}\s/.test(line) || /^---\s*$/.test(line)) break;
    kept.push(line);
  }
  return kept.join('\n').trim();
}

async function main([beforePath]) {
  const before = JSON.parse(readFileSync(beforePath, 'utf8')).releases.map(entry => entry.tag);
  const after = JSON.parse(readFileSync(new URL('../src/data/releases.json', import.meta.url), 'utf8')).releases;
  const added = after.filter(entry => !before.includes(entry.tag));
  const out = [];
  const covers = [];
  out.push('Opened by `.github/workflows/box-release.yml` for a new box release. It is a draft and is never merged by the workflow.');
  out.push('');
  out.push('A builder finishes it: reads the new lines on the releases page, works through each truchsess PR below, checks every new string against the release commit, ticks the boxes, and hands it to the supervisor for review (DOCS10).');
  for (const entry of added) {
    const index = after.findIndex(item => item.tag === entry.tag);
    const older = after[index + 1];
    out.push('');
    out.push(`## ${entry.version}`);
    out.push('');
    out.push(`Release: https://github.com/oldschool-ag/truchsess/releases/tag/${entry.tag}`);
    for (const line of entry.lines) out.push(`- **${line.title}**: ${line.text}`);
    if (entry.note) out.push(`- ${entry.note}`);
    if (!older) continue;
    const compare = await api(`/compare/${older.tag}...${entry.tag}`);
    const numbers = [...new Set(compare.commits.map(commit => (commit.commit.message.split('\n')[0].match(/\(#(\d+)\)\s*$/) || [])[1]).filter(Boolean))];
    out.push('');
    out.push(`Truchsess PRs since ${older.version}:`);
    for (const number of numbers) {
      const pr = await api(`/pulls/${number}`);
      covers.push(`oldschool-ag/truchsess#${number}`);
      const section = userDocsSection(pr.body);
      out.push('');
      out.push(`- [ ] oldschool-ag/truchsess#${number} ${pr.title}`);
      if (section) out.push(section.split('\n').map(line => `  ${line}`.trimEnd()).join('\n'));
      else out.push('  (no "For the user docs" section)');
    }
  }
  out.push('');
  out.push('## Still to do before review');
  out.push('');
  out.push('- [ ] Every new releases page line is only what people see or use, in plain English');
  out.push('- [ ] Every page a PR above changes is updated against the release commit; planned things go to Not possible yet');
  out.push('- [ ] `npm test` passes');
  out.push('');
  out.push(`Covers: ${covers.join(', ') || 'no truchsess PR found'}`);
  out.push('');
  out.push('Part of oldschool-ag/truchsess#516.');
  console.log(out.join('\n'));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2)).catch(error => {
    console.error(`release-pr-body: ${error.message}`);
    process.exit(1);
  });
}
