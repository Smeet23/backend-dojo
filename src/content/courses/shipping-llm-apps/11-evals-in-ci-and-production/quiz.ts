import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-evals-in-ci-and-production-online-judge-cost",
    lectures: [11],
    tags: ["evals-in-ci-and-production"],
    type: "number",
    prompt:
      "Your assistant serves 40,000 requests a day. You run 3 LLM judges asynchronously on a 2% sample of traces, and each judge call costs $0.004. What is the judge cost for a 30-day month, in whole dollars?",
    answer: 288,
    unit: "$",
    explanation:
      "2% of 40,000 is 800 traces a day. 800 × 3 judges = 2,400 calls, and 2,400 × $0.004 = $9.60 a day. Over 30 days that is $288. Judging every request would cost 50 times more.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-evals-in-ci-and-production-guardrail-or-async",
    lectures: [11],
    tags: ["evals-in-ci-and-production"],
    type: "mcq",
    prompt:
      "Your support bot handles 100,000 requests a day with a p95 latency budget of 2 s. You want to catch replies that state facts not supported by the retrieved policy documents. You have a calibrated LLM judge with a 4% false-fail rate that takes about 1.5 s. Where should it run?",
    answer: "Asynchronously on a sampled slice of finished traces, reported as a corrected rate with an alert",
    options: [
      "Asynchronously on a sampled slice of finished traces, reported as a corrected rate with an alert",
      "Inline on every request as a guardrail, retrying the generation when the judge fails it",
      "Inline only on requests from paying customers, so the latency cost is limited",
      "Only in CI on the golden set, since production checks cannot use references",
    ],
    explanation:
      "Inline, the judge would add 1.5 s to every request and block about 4,000 good replies a day. Async sampling measures the rate without latency. CI alone would miss failures on real traffic, and faithfulness to retrieved documents needs no golden reference.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-evals-in-ci-and-production-overnight-red",
    lectures: [11],
    tags: ["evals-in-ci-and-production"],
    type: "scenario",
    prompt:
      "Your nightly CI run on main goes red: the factual-consistency judge now fails 9 of 50 golden cases, up from 3. Nobody merged anything since the last green run. The code-assertion tests all pass, and the pipeline's outputs on the failed cases look the same as last week.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The judge calls a model alias that the provider updated, so the judge changed, not the pipeline",
          "The golden set leaked into the pipeline prompt and inflated last week's pass rate",
          "Random nondeterminism in the pipeline that happened to hit six cases at once",
        ],
        answer: "The judge calls a model alias that the provider updated, so the judge changed, not the pipeline",
      },
      {
        label: "Best next step",
        options: [
          "Pin the judge to a dated model snapshot, then hand-label the flipped cases and re-measure its TPR and TNR",
          "Roll back the latest prompt change on main",
          "Raise the judge's pass threshold until the build is green again",
        ],
        answer: "Pin the judge to a dated model snapshot, then hand-label the flipped cases and re-measure its TPR and TNR",
      },
    ],
    explanation:
      "Same outputs and no merges point at the evaluator, not the product. Pinning stops silent changes, and fresh labels show whether the judge got stricter. Rolling back the prompt or loosening the threshold hides the problem.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-evals-in-ci-and-production-pass-rate-meaning",
    lectures: [11],
    tags: ["evals-in-ci-and-production"],
    type: "mcq",
    prompt: "Your CI golden set of 150 curated cases passes at 97%. What does that number tell you?",
    answer: "The change did not regress the known failure modes and flows the set was built to cover",
    options: [
      "The change did not regress the known failure modes and flows the set was built to cover",
      "About 97% of production requests will get a correct answer",
      "The judges used in CI agree with human labels 97% of the time",
      "The app will pass at least 97% of the async evals run on live traffic",
    ],
    explanation:
      "A golden set is deliberately curated around past failures and edge cases, not sampled from traffic, so it measures stability on known issues. Production accuracy comes from sampled online evals, and judge agreement is measured separately against human labels.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-evals-in-ci-and-production-incident-loop",
    lectures: [11],
    tags: ["evals-in-ci-and-production"],
    type: "order",
    prompt:
      "An async eval alert shows the \"emailed without checking the calendar\" rate jumped after a deploy. Put the response in order.",
    steps: [
      "Open a sample of the flagged traces and confirm the failure is real, not judge drift",
      "Roll back or flag off the change that caused it",
      "Add the failing traces to the golden set as regression cases tagged with the failure mode",
      "Fix the prompt or code and confirm the new cases pass in CI against the baseline",
      "Redeploy and watch the corrected rate for that failure mode on sampled traffic",
    ],
    explanation:
      "Confirm with real traces first, because alerts can come from a drifting judge. Then stop the harm, turn the incident into regression tests, fix against the gate, and verify online. That is the CI and production loop closing.",
    lessonAnchor: "failure-modes",
  },
];
