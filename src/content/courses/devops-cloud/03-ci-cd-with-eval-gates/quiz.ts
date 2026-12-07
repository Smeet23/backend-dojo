import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-ci-cd-with-eval-gates-golden-set-size",
    lectures: [3],
    tags: ["ci-cd-with-eval-gates"],
    type: "number",
    prompt:
      "Your eval gate's pass rate is about 0.90. You want its standard error, √(p × (1 − p) / n), to be 1 percentage point (0.01). How many golden cases do you need? Whole number.",
    answer: 900,
    unit: "cases",
    explanation:
      "n = p(1 − p) / SE² = 0.9 × 0.1 / 0.01² = 0.09 / 0.0001 = 900. At 150 cases the standard error is about 2.4 points, so a small PR gate only catches large drops.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-ci-cd-with-eval-gates-model-release",
    lectures: [3],
    tags: ["ci-cd-with-eval-gates"],
    type: "mcq",
    prompt:
      "You are switching the assistant to a newer model version. Offline evals look slightly better, but you know quality can regress on traffic the golden set doesn't cover. You can afford a few hundred users seeing worse answers, not thousands. Which release strategy fits best?",
    answer: "A canary at 5–10% of traffic, promoted on error rate, latency and sampled online eval scores",
    options: [
      "A canary at 5–10% of traffic, promoted on error rate, latency and sampled online eval scores",
      "Blue-green: bring up the new version fully, then flip all traffic at once",
      "A rolling update, since Kubernetes replaces pods gradually anyway",
      "Ship to everyone and rely on the offline eval improvement",
    ],
    explanation:
      "A canary limits exposure and collects real-traffic quality evidence before promotion. Blue-green flips everyone at once. A rolling update replaces all pods in minutes with no quality check, and offline evals miss uncovered traffic.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-ci-cd-with-eval-gates-flaky-gate",
    lectures: [3],
    tags: ["ci-cd-with-eval-gates"],
    type: "scenario",
    prompt:
      "The PR eval gate runs 60 golden cases and fails if the pass rate is below 0.92. The same commit, rerun three times with no changes, scored 0.95, 0.90 and 0.93. Engineers have started clicking \"re-run\" until it passes.",
    fields: [
      {
        label: "Cause",
        options: [
          "With 60 cases the pass rate's standard error is about 3.3 points, so a fixed 0.92 threshold sits inside the noise",
          "The CI runner is out of memory, so some eval calls are dropped",
          "The model provider is returning cached answers from a different prompt",
        ],
        answer:
          "With 60 cases the pass rate's standard error is about 3.3 points, so a fixed 0.92 threshold sits inside the noise",
      },
      {
        label: "Next step",
        options: [
          "Gate on a margin below main's baseline on the same cases, enlarge the set, and repeat borderline cases",
          "Lower the threshold to 0.85 so the gate stops failing",
          "Set temperature to 0 and assert exact expected outputs",
        ],
        answer: "Gate on a margin below main's baseline on the same cases, enlarge the set, and repeat borderline cases",
      },
    ],
    explanation:
      "√(0.93 × 0.07 / 60) ≈ 0.033, so reruns swing several points. A paired comparison against the baseline with more cases makes the gate meaningful. A lower threshold just hides regressions, and exact-match asserts break on harmless wording changes.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-ci-cd-with-eval-gates-oidc",
    lectures: [3],
    tags: ["ci-cd-with-eval-gates"],
    type: "mcq",
    prompt: "How does GitHub Actions OIDC remove the need for stored AWS keys?",
    answer:
      "The job gets a signed GitHub token describing the repo and environment, and AWS STS exchanges it for short-lived role credentials if the role's trust policy matches",
    options: [
      "The job gets a signed GitHub token describing the repo and environment, and AWS STS exchanges it for short-lived role credentials if the role's trust policy matches",
      "GitHub stores the AWS access key encrypted and injects it only at run time",
      "AWS trusts any GitHub-hosted runner's IP range, so no credentials are needed",
      "The OIDC token itself is an AWS access key that expires after the workflow",
    ],
    explanation:
      "OIDC is federation: GitHub vouches for the workflow's identity and AWS issues temporary credentials for a specific role. Encrypted secrets are still long-lived keys, runner IPs are not an identity, and the JWT is not an AWS credential.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-ci-cd-with-eval-gates-pipeline-order",
    lectures: [3],
    tags: ["ci-cd-with-eval-gates"],
    type: "order",
    prompt:
      "An interviewer asks you to walk a prompt change from PR to full production. Put the stages in order.",
    steps: [
      "Lint, type-check, unit tests and a smoke eval against main's baseline on the PR",
      "On merge, build the image once and push it tagged with the git SHA",
      "Deploy that image to staging with OIDC credentials and run the full eval suite and smoke tests",
      "Approve the production environment and release a canary to a small share of traffic",
      "Promote to 100% if errors, latency and online eval scores hold, otherwise redeploy the previous SHA",
    ],
    explanation:
      "Cheap checks run first on the PR, the artifact is built once and promoted unchanged, the full suite runs on a real deployment, and production exposure grows only on evidence with a ready rollback.",
    lessonAnchor: "interview-answer",
  },
];
