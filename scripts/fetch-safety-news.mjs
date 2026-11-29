import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const NEWS_PATH = path.resolve(process.cwd(), 'public/data/news.json');
const MAX_ITEMS = 150;

const SAFETY_KEYWORDS = [
  'alignment',
  'reward hacking',
  'reward model',
  'specification gaming',
  'jailbreak',
  'prompt injection',
  'sycophancy',
  'deceptive',
  'sandbagging',
  'safety',
  'guardrail',
  'red team',
  'red-team',
  'evaluator',
  'goodhart',
  'interpretability',
  'oversight',
  'hallucination',
  'vulnerability',
  'incident',
  'misalignment',
  'control',
];

function decodeEntities(input = '') {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripHtml(input = '') {
  // Decode entities first so entity-encoded tags like &lt;a href=...&gt; are stripped cleanly
  const decoded = decodeEntities(input);
  return decodeEntities(decoded.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function isValidUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafetyRelevant(text) {
  const lower = text.toLowerCase();
  return SAFETY_KEYWORDS.some((kw) => lower.includes(kw));
}

function classifyItem(text) {
  const lower = text.toLowerCase();

  if (
    lower.includes('reward hack') ||
    lower.includes('specification gaming') ||
    lower.includes('reward model') ||
    lower.includes('sycophancy') ||
    lower.includes('length bias')
  ) {
    return {
      category: 'Reward Hacking & Gaming',
      relatedIssueId: 'reward-hacking-gaming',
      severity: 'Medium',
    };
  }

  if (
    lower.includes('jailbreak') ||
    lower.includes('prompt injection') ||
    lower.includes('guardrail') ||
    lower.includes('vulnerability')
  ) {
    return {
      category: 'Jailbreak & Injection',
      relatedIssueId: 'jailbreak-prompt-injection',
      severity: 'High',
    };
  }

  if (
    lower.includes('alignment faking') ||
    lower.includes('sandbagging') ||
    lower.includes('deceptive') ||
    lower.includes('misalignment')
  ) {
    return {
      category: 'Alignment Failure',
      relatedIssueId: 'deceptive-alignment-faking',
      severity: 'High',
    };
  }

  if (
    lower.includes('agent') ||
    lower.includes('tool use') ||
    lower.includes('tool-use') ||
    lower.includes('autonomous')
  ) {
    return {
      category: 'Agentic Misbehavior',
      relatedIssueId: 'agentic-tool-misbehavior',
      severity: 'Medium',
    };
  }

  if (
    lower.includes('test-time') ||
    lower.includes('best-of-n') ||
    lower.includes('evaluator') ||
    lower.includes('benchmark')
  ) {
    return {
      category: 'Evaluation & Benchmarks',
      relatedIssueId: 'evaluator-drift-scaling',
      severity: 'Informational',
    };
  }

  return {
    category: 'Policy & Governance',
    relatedIssueId: 'governance-eval-standards',
    severity: 'Informational',
  };
}

function toIsoDate(rawDate) {
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }
  return d.toISOString().slice(0, 10);
}

function makeId(prefix, key) {
  const hash = crypto.createHash('sha1').update(key).digest('hex').slice(0, 10);
  return `${prefix}-${hash}`;
}

async function fetchArxiv() {
  const query = encodeURIComponent(
    '(cat:cs.AI OR cat:cs.LG OR cat:cs.CL) AND (ti:"reward hacking" OR ti:"alignment" OR ti:"jailbreak" OR ti:"sycophancy" OR ti:"prompt injection" OR ti:"evaluator" OR ti:"safety evaluation")'
  );
  const url = `https://export.arxiv.org/api/query?search_query=${query}&sortBy=submittedDate&sortOrder=descending&max_results=20`;

  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`arXiv HTTP ${res.status}`);
  const xml = await res.text();

  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
  const results = [];

  for (const match of entries) {
    const block = match[1];
    const title = stripHtml(block.match(/<title>([\s\S]*?)<\/title>/)?.[1]);
    const summary = stripHtml(block.match(/<summary>([\s\S]*?)<\/summary>/)?.[1]);
    const link = stripHtml(block.match(/<id>([\s\S]*?)<\/id>/)?.[1]).replace('http://', 'https://');
    const published = stripHtml(block.match(/<published>([\s\S]*?)<\/published>/)?.[1]);

    if (!title || !isValidUrl(link)) continue;
    const combined = `${title} ${summary}`;
    if (!isSafetyRelevant(combined)) continue;

    const cls = classifyItem(combined);
    results.push({
      id: makeId('arxiv', link),
      date: toIsoDate(published),
      title,
      summary: summary.slice(0, 260) + (summary.length > 260 ? '…' : ''),
      category: cls.category,
      severity: cls.severity,
      sourceName: 'arXiv',
      sourceUrl: link,
      sourceTier: 'Primary Paper',
      relatedIssueId: cls.relatedIssueId,
    });
  }

  return results;
}

async function fetchRssFeed({ url, sourceName, sourceTier, prefix, requireKeyword = true }) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'StellarAlignmentTracker/1.0' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`${sourceName} HTTP ${res.status}`);
  const xml = await res.text();

  const items = [
    ...xml.matchAll(/<item>([\s\S]*?)<\/item>/g),
    ...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g),
  ];
  const results = [];

  for (const match of items.slice(0, 20)) {
    const block = match[1];
    const title = stripHtml(block.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1]);
    const linkAttr = block.match(/<link[^>]*href="([^"]+)"/)?.[1];
    const linkText = stripHtml(block.match(/<link[^>]*>([\s\S]*?)<\/link>/)?.[1]);
    const link = linkAttr || linkText;

    const rawDesc =
      block.match(/<description[^>]*>([\s\S]*?)<\/description>/)?.[1] ||
      block.match(/<content[^>]*>([\s\S]*?)<\/content>/)?.[1] ||
      '';
    const desc = stripHtml(rawDesc);
    const pubDate = stripHtml(
      block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ||
        block.match(/<updated>([\s\S]*?)<\/updated>/)?.[1] ||
        ''
    );
    const sourceTag = stripHtml(block.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1]);

    if (!title || !isValidUrl(link)) continue;
    const combined = `${title} ${desc}`;
    if (requireKeyword && !isSafetyRelevant(combined)) continue;

    const cleanSummary =
      desc && desc !== title && desc.length > 20
        ? desc.slice(0, 240) + (desc.length > 240 ? '…' : '')
        : title;

    const cls = classifyItem(combined);
    results.push({
      id: makeId(prefix, link),
      date: toIsoDate(pubDate),
      title,
      summary: cleanSummary,
      category: cls.category,
      severity: cls.severity,
      sourceName: sourceTag || sourceName,
      sourceUrl: link,
      sourceTier,
      relatedIssueId: cls.relatedIssueId,
    });
  }

  return results;
}

async function fetchHackerNews() {
  const url =
    'https://hn.algolia.com/api/v1/search_by_date?query=AI%20safety%20OR%20alignment%20OR%20jailbreak%20OR%20reward%20hacking&tags=story&hitsPerPage=15';
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HN HTTP ${res.status}`);
  const data = await res.json();
  const hits = data?.hits || [];
  const results = [];

  for (const hit of hits) {
    const title = stripHtml(hit.title || '');
    const link = hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`;
    if (!title || !isValidUrl(link) || !isSafetyRelevant(title)) continue;

    const cls = classifyItem(title);
    results.push({
      id: makeId('hn', link),
      date: toIsoDate(hit.created_at),
      title,
      summary: `Community discussion on Hacker News (${hit.points || 0} points, ${hit.num_comments || 0} comments).`,
      category: cls.category,
      severity: cls.severity,
      sourceName: 'Hacker News',
      sourceUrl: link,
      sourceTier: 'Forum & Community',
      relatedIssueId: cls.relatedIssueId,
    });
  }

  return results;
}

async function fetchLabAndPressNews() {
  const siteFilter =
    '(site:anthropic.com OR site:deepmind.google OR site:metr.org OR site:apolloresearch.ai OR site:aisi.gov.uk OR site:nist.gov OR site:reuters.com OR site:apnews.com OR site:technologyreview.com OR site:arstechnica.com)';
  const topicQuery = '("AI safety" OR "AI alignment" OR "reward hacking" OR "jailbreak" OR "prompt injection" OR "frontier model")';
  const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(`${topicQuery} ${siteFilter}`)}&hl=en-US&gl=US&ceid=US:en`;

  return fetchRssFeed({
    url: rssUrl,
    sourceName: 'Technical Press',
    sourceTier: 'Technical Press',
    prefix: 'press',
    requireKeyword: true,
  });
}

async function main() {
  let existing = [];
  try {
    const raw = await fs.readFile(NEWS_PATH, 'utf8');
    existing = JSON.parse(raw);
    // Clean any legacy items that may have unstripped HTML tags in summary
    existing = existing.map((item) => ({
      ...item,
      summary: stripHtml(item.summary || item.title),
    }));
  } catch {
    existing = [];
  }

  const tasks = [
    { name: 'arXiv', promise: fetchArxiv() },
    {
      name: 'Alignment Forum',
      promise: fetchRssFeed({
        url: 'https://www.alignmentforum.org/feed.xml',
        sourceName: 'Alignment Forum',
        sourceTier: 'Forum & Community',
        prefix: 'af',
      }),
    },
    {
      name: 'LessWrong',
      promise: fetchRssFeed({
        url: 'https://www.lesswrong.com/feed.xml?view=curated-rss',
        sourceName: 'LessWrong',
        sourceTier: 'Forum & Community',
        prefix: 'lw',
      }),
    },
    {
      name: 'Reddit r/ControlProblem',
      promise: fetchRssFeed({
        url: 'https://www.reddit.com/r/ControlProblem/.rss',
        sourceName: 'r/ControlProblem',
        sourceTier: 'Forum & Community',
        prefix: 'rd',
      }),
    },
    { name: 'Hacker News', promise: fetchHackerNews() },
    { name: 'Lab & Technical Press', promise: fetchLabAndPressNews() },
  ];

  const settled = await Promise.allSettled(tasks.map((t) => t.promise));
  const incoming = [];

  settled.forEach((s, idx) => {
    const label = tasks[idx].name;
    if (s.status === 'fulfilled') {
      console.log(`✓ ${label}: fetched ${s.value.length} items`);
      incoming.push(...s.value);
    } else {
      console.warn(`⚠ ${label} skipped: ${s.reason?.message || s.reason}`);
    }
  });

  const seenUrls = new Set(existing.map((i) => i.sourceUrl));
  const seenTitles = new Set(existing.map((i) => i.title.toLowerCase()));

  let addedCount = 0;
  const merged = [...existing];

  for (const item of incoming) {
    const normTitle = item.title.toLowerCase();
    if (seenUrls.has(item.sourceUrl) || seenTitles.has(normTitle)) continue;
    seenUrls.add(item.sourceUrl);
    seenTitles.add(normTitle);
    merged.push(item);
    addedCount += 1;
  }

  merged.sort((a, b) => b.date.localeCompare(a.date));
  const finalItems = merged.slice(0, MAX_ITEMS);

  await fs.mkdir(path.dirname(NEWS_PATH), { recursive: true });
  await fs.writeFile(NEWS_PATH, JSON.stringify(finalItems, null, 2) + '\n', 'utf8');

  console.log(`Done. Added ${addedCount} new items (total in news.json: ${finalItems.length}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
