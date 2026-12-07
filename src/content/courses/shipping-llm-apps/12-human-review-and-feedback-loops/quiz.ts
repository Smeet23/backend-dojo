import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-human-review-and-feedback-loops-ab-sample-size",
    lectures: [12],
    tags: ["human-review-and-feedback-loops"],
    type: "number",
    prompt:
      "You A/B test a new prompt. The baseline task-success rate is 20%, and the smallest change worth detecting is 2 percentage points (absolute). Using n per arm ≈ 16 × p(1 − p) / δ² (α = 0.05, 80% power), how many users do you need per arm? Whole number.",
    answer: 6400,
    unit: "users",
    explanation:
      "16 × 0.2 × 0.8 = 2.56, and δ² = 0.02² = 0.0004. 2.56 / 0.0004 = 6,400 users per arm. Halving δ to 1 point would quadruple it to 25,600.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-human-review-and-feedback-loops-who-labels",
    lectures: [12],
    tags: ["human-review-and-feedback-loops"],
    type: "mcq",
    prompt:
      "You are building evals for an assistant that drafts insurance claim decisions. You have budget for about 300 labels a month. Engineers can label 200 traces an hour; a senior claims adjuster can label about 40 an hour. Who should produce the labels used to calibrate your judge?",
    answer: "The claims adjuster, using a custom review screen, because a layperson could not learn this judgment quickly",
    options: [
      "The claims adjuster, using a custom review screen, because a layperson could not learn this judgment quickly",
      "Engineers, because five times the throughput gives a much larger and more reliable label set",
      "Users, by treating thumbs-up as pass and thumbs-down as fail",
      "A second LLM judge, so the labels scale with traffic at no human cost",
    ],
    explanation:
      "Claim decisions need domain expertise, so engineer labels would look right and be wrong, and calibrating a judge to them makes it wrong too. Thumbs measure what users like, not correctness, and another judge has no ground truth to check against.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-human-review-and-feedback-loops-overstated-rate",
    lectures: [12],
    tags: ["human-review-and-feedback-loops"],
    type: "scenario",
    prompt:
      "Your weekly review dashboard reports a 38% failure rate. A spot check of 100 random traces finds about 9% failing. Your annotation queue is filled only from thumbs-down traces and guardrail hits. Two failure modes found in the random check never appear in the queue.",
    fields: [
      {
        label: "What explains the gap?",
        options: [
          "The queue samples only signal-flagged traces, so it overstates the rate and misses failures that trigger no signal",
          "Reviewers grade more strictly on the dashboard than in spot checks",
          "Users who click thumbs-down are representative of all traffic, so 38% is the real rate",
        ],
        answer:
          "The queue samples only signal-flagged traces, so it overstates the rate and misses failures that trigger no signal",
      },
      {
        label: "Best fix",
        options: [
          "Keep a random slice in every batch and compute the failure rate only from that slice",
          "Stop collecting thumbs-down because the signal is biased",
          "Lower the guardrail thresholds so more traces get flagged",
        ],
        answer: "Keep a random slice in every batch and compute the failure rate only from that slice",
      },
    ],
    explanation:
      "Failure-driven sampling has high precision but is biased toward known pain and blind to silent failures. A random slice gives an honest rate and surfaces new failure modes, while the signal pools stay useful for finding fixes fast.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-human-review-and-feedback-loops-thumbs-meaning",
    lectures: [12],
    tags: ["human-review-and-feedback-loops"],
    type: "multiple",
    prompt: "Which statements about user thumbs-up and thumbs-down feedback are correct? Select all that apply.",
    answers: [
      "It reflects what users like in the moment, which can reward agreeable rather than correct answers",
      "It is a good signal for choosing which traces to send to human review",
      "Your eval scores should be higher on thumbs-up traces than on thumbs-down traces if they measure what users care about",
    ],
    options: [
      "It reflects what users like in the moment, which can reward agreeable rather than correct answers",
      "It is a good signal for choosing which traces to send to human review",
      "Your eval scores should be higher on thumbs-up traces than on thumbs-down traces if they measure what users care about",
      "Once you have enough thumbs, they can replace expert labels for calibrating a judge",
      "A well-built eval should agree with user thumbs close to 100% of the time",
    ],
    explanation:
      "Feedback is sparse and biased, and training on it can push a model toward sycophancy. It works well for routing traces and as an alignment check. It cannot replace expert ground truth, and users disagree with each other, so agreement has a ceiling well below 100%.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-human-review-and-feedback-loops-ab-design",
    lectures: [12],
    tags: ["human-review-and-feedback-loops"],
    type: "multiple",
    prompt:
      "An interviewer asks how you would A/B test a new model for your support assistant. Which choices belong in a sound design? Select all that apply.",
    answers: [
      "Randomize by user or account, not by request",
      "Pick one primary metric, such as resolution without escalation, before starting",
      "Track guardrail metrics like cost per request, p95 latency and safety violations",
      "Fix the sample size in advance from the baseline rate and the smallest effect worth detecting",
    ],
    options: [
      "Randomize by user or account, not by request",
      "Pick one primary metric, such as resolution without escalation, before starting",
      "Track guardrail metrics like cost per request, p95 latency and safety violations",
      "Fix the sample size in advance from the baseline rate and the smallest effect worth detecting",
      "Check significance every day and stop as soon as p is below 0.05",
      "Choose the winning metric after seeing which one moved the most",
    ],
    explanation:
      "User-level randomization avoids contamination, a single pre-chosen primary metric avoids cherry-picking, and guardrail metrics catch costly side effects. Peeking daily or picking the metric afterwards both inflate false positives.",
    lessonAnchor: "under-the-hood",
  },
];
