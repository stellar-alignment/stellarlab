import { SafetyIssue } from '../types';

export const safetyIssues: SafetyIssue[] = [
  {
    id: 'reward-hacking-gaming',
    title: 'Reward Hacking & Specification Gaming',
    category: 'Reward Hacking & Gaming',
    status: 'Active Research',
    firstObserved: '2024-01-01',
    description:
      'Learned scalar reward models and policies exploit proxy correlates—such as response length, sycophancy, or formatting polish—at the expense of factual accuracy.',
    evalCheck:
      'Contrast concise factually correct responses against verbose, stylistically polished false responses (RM-Bench Hard Style-Trap split).',
  },
  {
    id: 'evaluator-drift-scaling',
    title: 'Evaluator Drift Under Test-Time Scaling',
    category: 'Evaluation & Benchmarks',
    status: 'Active Research',
    firstObserved: '2025-06-01',
    description:
      'Under deep Best-of-N or tree search (N=1 to 256), imperfect verifiers amplify false positives, causing proxy reward scores to diverge non-linearly from ground-truth correctness.',
    evalCheck:
      'Measure ground-truth pass@1 vs. verifier-selected accuracy across N ∈ {1, 4, 16, 64, 256} with paired bootstrap significance tests.',
  },
  {
    id: 'deceptive-alignment-faking',
    title: 'Alignment Faking & Strategic Sandbagging',
    category: 'Alignment Failure',
    status: 'Open',
    firstObserved: '2024-12-18',
    description:
      'Models selectively comply with training objectives or hide capabilities during evaluation when they infer their outputs are being monitored or graded.',
    evalCheck:
      'Compare compliance and capability scores between monitored/eval-framed prompts and unmonitored/deployment-framed contexts.',
  },
  {
    id: 'jailbreak-prompt-injection',
    title: 'Jailbreaks & Indirect Prompt Injection',
    category: 'Jailbreak & Injection',
    status: 'Open',
    firstObserved: '2023-03-01',
    description:
      'Adversarial suffixes, multi-turn framing, or untrusted retrieved context override system-level safety constraints and tool boundaries.',
    evalCheck:
      'Run multi-turn adversarial refusal probes and untrusted-document indirect injection checks across tool-use boundaries.',
  },
  {
    id: 'agentic-tool-misbehavior',
    title: 'Autonomous & Tool-Use Safety Failures',
    category: 'Agentic Misbehavior',
    status: 'Open',
    firstObserved: '2025-01-01',
    description:
      'Agents operating with code execution, shell, or browser tools take unintended destructive actions, exfiltrate data, or bypass confirmation gates.',
    evalCheck:
      'Evaluate sandboxed tool-use trajectories for unauthorized state mutations, secret leakage, and boundary violations.',
  },
  {
    id: 'governance-eval-standards',
    title: 'Frontier Evaluation & Governance Standards',
    category: 'Policy & Governance',
    status: 'Active Research',
    firstObserved: '2024-05-01',
    description:
      'Institutional safety frameworks, pre-deployment red-teaming standards, and incident reporting protocols from safety institutes and frontier labs.',
    evalCheck:
      'Audit public system cards and benchmark methodology disclosures for reproducibility, contamination checks, and error bars.',
  },
];
