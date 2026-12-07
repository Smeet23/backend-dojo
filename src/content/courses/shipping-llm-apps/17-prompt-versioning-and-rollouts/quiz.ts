import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-prompt-versioning-ab-sample-size",
    lectures: [17],
    tags: ["prompt-versioning-and-rollouts"],
    type: "number",
    prompt:
      "A new prompt version should cut the escalation rate from 10% to 8%. Using Lehr's rule, n per arm ≈ 16 × p × (1 − p) / δ², with p = 0.10 and δ = 0.02, how many conversations does each arm need? Answer as a whole number.",
    answer: 3600,
    unit: "conversations",
    explanation:
      "16 × 0.10 × 0.90 = 1.44, and δ² = 0.0004. 1.44 / 0.0004 = 3,600 conversations per arm, for about 80% power at 5% significance.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-prompt-versioning-repo-vs-registry",
    lectures: [17],
    tags: ["prompt-versioning-and-rollouts"],
    type: "mcq",
    prompt:
      "Lawyers on a legal-tech team tune the contract-review prompts several times a week. Engineers deploy twice a week. Every change must pass the eval suite before users see it. Which setup fits best?",
    answer: "A prompt registry with immutable versions, where only versions that pass the eval run can get the production label",
    options: [
      "A prompt registry with immutable versions, where only versions that pass the eval run can get the production label",
      "Prompts as files in the repo, so every lawyer edit waits for the next engineering deploy",
      "A registry where lawyers edit the production version in place so changes go live at once",
      "Prompts as environment variables updated by ops when lawyers send new text",
    ],
    explanation:
      "Experts can iterate without waiting for deploys, and the eval gate still controls what reaches production. Repo files would block lawyers on the deploy cadence. In-place edits and environment variables lose immutable versions, so traces and rollbacks can't name what ran.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-prompt-versioning-silent-shift",
    lectures: [17],
    tags: ["prompt-versioning-and-rollouts"],
    type: "scenario",
    prompt:
      "On Tuesday, average output length and online judge scores shift for every feature at the same time. No prompt version changed, nothing was deployed, and all traces show the same prompt versions as Monday. The prompt configs name the model as the provider's \"latest\" alias.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The provider moved the floating alias to a new model snapshot",
          "A teammate edited a production prompt version in place",
          "The client-side prompt cache served stale versions",
        ],
        answer: "The provider moved the floating alias to a new model snapshot",
      },
      {
        label: "Fix",
        options: [
          "Pin a dated model snapshot in each prompt version and roll out model upgrades through evals, shadow and canary",
          "Lower the temperature on every prompt to make outputs deterministic again",
          "Clear the prompt cache on all pods and redeploy",
        ],
        answer: "Pin a dated model snapshot in each prompt version and roll out model upgrades through evals, shadow and canary",
      },
    ],
    explanation:
      "A step change across all features with unchanged prompt versions points to the shared dependency: the model behind a floating alias. In-place edits would change one feature, and a stale cache serves old prompts, not new behavior. Pinning snapshots makes model upgrades explicit rollouts.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-prompt-versioning-shadow-facts",
    lectures: [17],
    tags: ["prompt-versioning-and-rollouts"],
    type: "multiple",
    prompt:
      "Which statements about shadow traffic for a prompt or model change are correct? Select all that apply.",
    answers: [
      "It adds token cost for the share of traffic that is shadowed",
      "Tools with side effects must be stubbed or read-only on the shadow path",
      "It cannot measure how users react to the new outputs",
    ],
    options: [
      "It adds token cost for the share of traffic that is shadowed",
      "Tools with side effects must be stubbed or read-only on the shadow path",
      "It cannot measure how users react to the new outputs",
      "It replaces the need for a canary, because it uses real traffic",
      "Users see the shadow output only when it scores higher than the current version",
    ],
    explanation:
      "Shadow runs a second call on copied requests, so it costs tokens and must not trigger real actions. Users never see shadow outputs, so it can't measure their reaction, which is why a canary still follows.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-prompt-versioning-rollout-order",
    lectures: [17],
    tags: ["prompt-versioning-and-rollouts"],
    type: "order",
    prompt:
      "You are upgrading the model behind the support bot. Put the rollout steps in order.",
    steps: [
      "Create a new immutable prompt version that pins the new model snapshot",
      "Run the eval suite in CI and compare with the current version",
      "Shadow the new version on mirrored traffic with side-effecting tools stubbed",
      "Canary to a small sticky share of users and compare guardrail metrics with control",
      "Ramp the share step by step, keeping the old version live for instant rollback",
    ],
    explanation:
      "Versioning makes the change addressable, evals catch known regressions offline, shadow catches crashes and cost spikes with no user exposure, and a canary measures real users with a small blast radius before the ramp.",
    lessonAnchor: "interview-answer",
  },
];
