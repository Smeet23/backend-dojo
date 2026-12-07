import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-automated-evaluators-judge-cost",
    lectures: [8],
    tags: ["automated-evaluators"],
    type: "number",
    prompt:
      "Your app serves 50,000 traces a day. You judge a 5% sample with 4 separate LLM judges. Each judge call uses 3,000 input tokens and 200 output tokens. Assume the judge model costs $0.40 per million input tokens and $1.60 per million output tokens. What is the daily judging cost? Round to the nearest whole dollar.",
    answer: 15,
    unit: "USD/day",
    explanation:
      "Sampled traces: 2,500. Calls: 2,500 × 4 = 10,000. Per call: 3,000 × $0.40/1M = $0.0012, plus 200 × $1.60/1M = $0.00032, so $0.00152. 10,000 × $0.00152 = $15.20, about $15 a day.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "shipping-automated-evaluators-pick-evaluator",
    lectures: [8],
    tags: ["automated-evaluators"],
    type: "mcq",
    prompt:
      "The system prompt clearly tells a text-to-SQL agent to honor every filter the user states. Error analysis shows that when users write \"pets allowed, under $2,000\", the generated query sometimes drops the price filter. You need an eval that runs in CI and on production samples. What do you build?",
    answer: "A code check that verifies a price condition exists in the SQL whenever the user's message names a price",
    options: [
      "A code check that verifies a price condition exists in the SQL whenever the user's message names a price",
      "An LLM judge that rates whether the SQL respects the user's intent from 1 to 5",
      "A prompt edit adding \"always include all filters\", with no eval",
      "An LLM judge that compares the SQL text to a hand-written reference query",
    ],
    explanation:
      "The instruction already exists, so this is a generalization failure that deserves measurement, and the criterion is objective enough for code that runs on unlabeled traffic. A 1–5 judge is noisy, repeating an instruction the model already ignores is speculative, and comparing SQL text fails on equivalent queries.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-automated-evaluators-leak",
    lectures: [8],
    tags: ["automated-evaluators"],
    type: "scenario",
    prompt:
      "Your dietary-adherence judge reaches TPR 0.98 and TNR 0.97 on dev. On a fresh batch of labeled production traces, TNR falls to 0.62. Your 101 labeled traces came from 47 distinct user queries, and you split them by shuffling individual traces.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Traces of the same query landed in both train and dev, so few-shot examples were near-copies of dev cases",
          "The judge model was silently updated by the provider between runs",
          "Production traffic has a higher failure rate than the labeled set",
        ],
        answer: "Traces of the same query landed in both train and dev, so few-shot examples were near-copies of dev cases",
      },
      {
        label: "Best next step",
        options: [
          "Re-split by query and stratify by label, then re-measure dev and test",
          "Add more few-shot examples from dev to cover the new failures",
          "Report the dev numbers, since dev is the larger split",
        ],
        answer: "Re-split by query and stratify by label, then re-measure dev and test",
      },
    ],
    explanation:
      "Near-identical traces across splits leak labels into the prompt and inflate dev scores. Splitting by query removes the leak. Pulling dev examples into the prompt repeats the mistake, and a different failure rate in production does not change TNR, which is measured within the failing class.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-automated-evaluators-why-split",
    lectures: [8],
    tags: ["automated-evaluators"],
    type: "mcq",
    prompt:
      "Why does a judge's labeled data go mostly to dev and test (about 40% each) instead of mostly to train, as in ordinary supervised learning?",
    answer: "The judge only needs a handful of few-shot examples from train, and the value of labels is in measuring its error rates",
    options: [
      "The judge only needs a handful of few-shot examples from train, and the value of labels is in measuring its error rates",
      "LLM judges overfit to large training sets, so train must be kept small to avoid memorization",
      "The judge's weights are fine-tuned on the dev set, so dev needs most of the data",
      "Test must be at least as large as train, or TPR and TNR cannot be computed",
    ],
    explanation:
      "Nothing is trained by gradient descent. Train is only a pool for two or three examples per class, and in-context gains plateau quickly. More dev and test labels make TPR and TNR estimates precise, which is what the labels are for.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-automated-evaluators-judge-prompt",
    lectures: [8],
    tags: ["automated-evaluators"],
    type: "multiple",
    prompt:
      "An interviewer asks what goes into a good LLM-judge prompt for one failure mode. Select all that apply.",
    answers: [
      "Precise pass and fail definitions written from your open codes",
      "Two or three hard few-shot examples per class drawn from the train split",
      "JSON output with a short reasoning field before the verdict",
    ],
    options: [
      "Precise pass and fail definitions written from your open codes",
      "Two or three hard few-shot examples per class drawn from the train split",
      "JSON output with a short reasoning field before the verdict",
      "The reviewer's open-code notes for the trace being judged",
      "A 1–10 quality scale so small differences show up",
      "Several criteria at once, such as tone, accuracy and format, to save calls",
    ],
    explanation:
      "Definitions, train-only examples and reasoning-then-verdict are the core components. Reviewer notes do not exist in production, so including them inflates scores. Fine scales are hard to validate, and multi-criterion judges hide which criterion failed.",
    lessonAnchor: "under-the-hood",
  },
];
