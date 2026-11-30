import fs from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const NEWS_PATH = path.resolve(process.cwd(), 'public/data/news.json');
const BREACHES_PATH = path.resolve(process.cwd(), 'src/data/breaches.json');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getBasePath() {
  const repo = process.env.GITHUB_REPOSITORY;
  if (repo) {
    const [owner, name] = repo.split('/');
    if (name && name.toLowerCase() !== `${owner.toLowerCase()}.github.io`) {
      return `/${name}`;
    }
  }
  return '';
}

function buildNavHtml(base) {
  const links = [
    { label: 'Home', href: `${base}/` },
    { label: 'Latest News & Breach Map', href: `${base}/news` },
    { label: 'Our Lab', href: `${base}/about` },
    { label: 'Research', href: `${base}/research` },
    { label: 'Projects (ARM)', href: `${base}/projects` },
    { label: 'Models', href: `${base}/models` },
    { label: 'Publications', href: `${base}/publications` },
    { label: 'Researcher', href: `${base}/researcher` },
    { label: 'Contact', href: `${base}/contact` },
  ];
  return `<nav aria-label="Site navigation"><p>${links
    .map((l) => `<a href="${l.href}">${escapeHtml(l.label)}</a>`)
    .join(' | ')}</p></nav>`;
}

function wrapNoscript(base, title, bodyHtml) {
  return `<noscript>
      <main style="max-width: 820px; margin: 48px auto; padding: 0 24px; font-family: Georgia, serif; color: #0B1220; background: #FFFFFF; line-height: 1.65;">
        ${buildNavHtml(base)}
        <hr />
        <h1>${escapeHtml(title)}</h1>
        ${bodyHtml}
      </main>
    </noscript>`;
}

function replaceNoscript(templateHtml, noscriptBlock, pageTitle) {
  let html = templateHtml.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(pageTitle)}</title>`
  );
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, noscriptBlock);
  return html;
}

async function main() {
  const base = getBasePath();
  const indexPath = path.join(DIST_DIR, 'index.html');
  const templateHtml = await fs.readFile(indexPath, 'utf8');

  let news = [];
  try {
    news = JSON.parse(await fs.readFile(NEWS_PATH, 'utf8'));
  } catch {
    news = [];
  }

  let breaches = [];
  try {
    breaches = JSON.parse(await fs.readFile(BREACHES_PATH, 'utf8'));
  } catch {
    breaches = [];
  }

  const newsListHtml = news
    .slice(0, 20)
    .map(
      (n) =>
        `<li><strong>[${escapeHtml(n.date)}]</strong> <a href="${escapeHtml(n.sourceUrl)}">${escapeHtml(n.title)}</a> — ${escapeHtml(n.category)} (${escapeHtml(n.sourceName)}). ${escapeHtml(n.summary)}</li>`
    )
    .join('\n          ');

  const breachListHtml = breaches
    .map(
      (b) =>
        `<li><strong>${escapeHtml(b.city)}, ${escapeHtml(b.country)} (${escapeHtml(b.date)}):</strong> ${escapeHtml(b.title)} — Target: ${escapeHtml(b.targetInstitution)}. Failure mechanism: ${escapeHtml(b.alignmentFailureMechanism)}</li>`
    )
    .join('\n          ');

  const pages = [
    {
      route: '',
      title: 'Stellar Alignment | AI Safety & Alignment Research',
      body: `
        <p>Stellar Alignment is an independent AI safety and alignment research initiative investigating how learned objectives, reward models, and automated evaluators behave under optimization pressure.</p>
        <p><strong>Central Research Question:</strong> Can frontier AI systems be developed with safety, alignment, and verifiability engineered natively into their foundation from inception, rather than bolted on post-hoc through superficial fine-tuning?</p>
        <h2>Latest AI Safety News &amp; Incidents</h2>
        <ul>${newsListHtml}</ul>
        <h2>Founding Architecture: Associative Reward Model (ARM-Qwen3-8B)</h2>
        <p>Built on Qwen3-8B using 4-bit NormalFloat (NF4) QLoRA on dual NVIDIA T4 GPUs over 7,500 curated preference pairs, ARM decomposes evaluation across six explicit supervision dimensions: instruction adherence, relevance, completeness, reasoning validity, task correctness, and communication quality.</p>
        <ul>
          <li>RewardBench 1 (Macro-Avg): 89.08%</li>
          <li>RewardBench 2 (Macro-Avg): 74.20%</li>
          <li>RM-Bench (Overall Matrix Avg): 74.88%</li>
          <li>JudgeBench (Micro-Avg): 62.50%</li>
        </ul>`,
    },
    {
      route: 'news',
      title: 'Latest News & Breach Telemetry | Stellar Alignment',
      body: `
        <h2>Global AI Alignment &amp; Security Telemetry Map</h2>
        <ul>${breachListHtml}</ul>
        <h2>Dated AI Safety News &amp; Incidents</h2>
        <ul>${newsListHtml}</ul>`,
    },
    {
      route: 'about',
      title: 'Our Lab | Stellar Alignment',
      body: `
        <p>Stellar Alignment investigates how learned objectives, reward models, and automated evaluators behave when subjected to optimization pressure.</p>
        <h2>Methodological Principles</h2>
        <ul>
          <li>Independent task-level evaluation on verifiable formal benchmarks.</li>
          <li>Controlled experimental design isolating evaluator variance from sampling noise.</li>
          <li>Statistical rigor with paired bootstrap tests and Holm-Bonferroni corrections.</li>
          <li>Transparent reporting, open checkpoints, and explicit boundary conditions.</li>
        </ul>
        <h2>Open Collaboration Problems</h2>
        <ul>
          <li>Multi-turn sycophancy auditing across scalar vs. decomposed evaluators.</li>
          <li>Verifier drift on code synthesis under Best-of-N scaling.</li>
          <li>Incident-to-eval test cases mapping disclosed breaches to minimal stress-test prompts.</li>
        </ul>`,
    },
    {
      route: 'research',
      title: 'Research Directions | Stellar Alignment',
      body: `
        <h2>Four Research Pillars</h2>
        <ul>
          <li><strong>Native Alignment &amp; Data Curation by Design:</strong> Embedding multi-attribute supervision into early training and data curation to prevent specification gaming.</li>
          <li><strong>Inference Scaling &amp; Verification Dynamics:</strong> Characterizing test-time search compute, PRM degradation, and error amplification under Best-of-N (N=1 to 256).</li>
          <li><strong>Optimization Limits &amp; Goodhart Boundaries:</strong> Mapping phase transitions where proxy reward maximization decouples from true intent.</li>
          <li><strong>Inference-Optimized Network Architectures:</strong> Parameter-efficient 4-bit NF4 QLoRA decomposed reward heads on accessible compute.</li>
        </ul>`,
    },
    {
      route: 'projects',
      title: 'Research Projects (ARM) | Stellar Alignment',
      body: `
        <h2>Associative Reward Model (ARM)</h2>
        <p>Founding research project investigating multi-dimensional preference supervision on Qwen3-8B (4-bit NF4 QLoRA, dual NVIDIA T4 GPUs, 7,500 curated preference pairs) across six explicit dimensions.</p>
        <p><a href="https://huggingface.co/Stellar-lab/Stellar-Qwen3-8B-ARM">ARM Model on Hugging Face</a> | <a href="https://github.com/pradeep-016/stellar-sar-lab">GitHub Repository</a></p>`,
    },
    {
      route: 'models',
      title: 'Models & Benchmarks | Stellar Alignment',
      body: `
        <h2>ARM-Qwen3-8B</h2>
        <p>Decomposed causal reward model supervising Instruction Adherence, Relevance, Completeness, Reasoning Validity, Task Correctness, and Communication Quality.</p>
        <ul>
          <li>AllenAI RewardBench 1: 89.08% Macro-Avg (85.52% 50/50 weighted)</li>
          <li>AllenAI RewardBench 2: 74.20% Macro-Avg</li>
          <li>RM-Bench: 74.88% Overall Avg (65.51% Hard Style-Trap)</li>
          <li>JudgeBench: 62.50% Micro-Avg</li>
        </ul>
        <p><a href="https://huggingface.co/Stellar-lab/Stellar-Qwen3-8B-ARM">View Model on Hugging Face</a></p>`,
    },
    {
      route: 'publications',
      title: 'Publications | Stellar Alignment',
      body: `
        <ul>
          <li><strong>Evaluator Reliability Under Test-Time Scaling</strong> (2026) — Accepted workshop paper at AIAS 2026 Workshop on Lifelong Agents (in conjunction with LLA 2026). Author: Pradeep L.</li>
          <li><strong>Associative Reward Model (ARM): Multi-Dimensional Preference Supervision in Language Models</strong> (2026) — Working manuscript in preparation. Author: Pradeep L.</li>
        </ul>`,
    },
    {
      route: 'researcher',
      title: 'Researcher Profile — Pradeep L | Stellar Alignment',
      body: `
        <p><strong>Pradeep L</strong> — Independent AI Alignment Researcher investigating reward hacking, evaluator reliability, and Goodhart divergence under optimization pressure.</p>
        <p><a href="https://github.com/pradeep-016">GitHub</a> | <a href="https://huggingface.co/Pradeep016">Hugging Face</a> | <a href="https://linkedin.com/in/pradeep016/">LinkedIn</a></p>`,
    },
    {
      route: 'contact',
      title: 'Contact | Stellar Alignment',
      body: `
        <p>For research correspondence, paper discussion, and collaboration inquiries:</p>
        <ul>
          <li>Email: <a href="mailto:pradeep.ai.research@zohomail.in">pradeep.ai.research@zohomail.in</a></li>
          <li>GitHub: <a href="https://github.com/pradeep-016/stellar-sar-lab">pradeep-016/stellar-sar-lab</a></li>
          <li>Hugging Face: <a href="https://huggingface.co/Stellar-lab">Stellar-lab</a></li>
        </ul>`,
    },
  ];

  for (const page of pages) {
    const block = wrapNoscript(base, page.title, page.body);
    const outHtml = replaceNoscript(templateHtml, block, page.title);

    if (page.route === '') {
      await fs.writeFile(indexPath, outHtml, 'utf8');
      await fs.writeFile(path.join(DIST_DIR, '404.html'), outHtml, 'utf8');
    } else {
      const routeDir = path.join(DIST_DIR, page.route);
      await fs.mkdir(routeDir, { recursive: true });
      await fs.writeFile(path.join(routeDir, 'index.html'), outHtml, 'utf8');
    }
  }

  console.log(`Generated <noscript> HTML for ${pages.length} routes (+ dist/404.html).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
