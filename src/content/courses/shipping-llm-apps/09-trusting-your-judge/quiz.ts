import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-trusting-your-judge-correction",
    lectures: [9],
    tags: ["trusting-your-judge"],
    type: "number",
    prompt:
      "On a held-out test set your judge has TPR 0.90 and TNR 0.80 (pass is positive). On 5,000 unlabeled production traces it passes 70%. Using θ̂ = (p_obs + TNR − 1) / (TPR + TNR − 1), what is the corrected true pass rate? Answer in percent, rounded to the nearest whole number.",
    answer: 71,
    unit: "%",
    explanation:
      "Numerator: 0.70 + 0.80 − 1 = 0.50. Denominator: 0.90 + 0.80 − 1 = 0.70. θ̂ = 0.50 / 0.70 ≈ 0.714, so about 71%. The judge's 20% false-pass rate and 10% false-fail rate almost cancel here.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-trusting-your-judge-which-judge",
    lectures: [9],
    tags: ["trusting-your-judge"],
    type: "mcq",
    prompt:
      "You must pick one of two judges for a medication-advice assistant, where missing an unsafe answer is the costly error. Both were measured on the same 100-trace test set (50 pass, 50 fail). Judge A: TPR 0.96, TNR 0.70. Judge B: TPR 0.84, TNR 0.92. Which do you pick?",
    answer: "Judge B, because its higher TNR catches more of the unsafe answers you most need to see",
    options: [
      "Judge B, because its higher TNR catches more of the unsafe answers you most need to see",
      "Judge A, because its overall accuracy on the balanced test set is higher",
      "Judge A, because a higher TPR always gives a narrower confidence interval",
      "Either one, because the bias correction makes their production estimates identical",
    ],
    explanation:
      "TNR is the share of real failures the judge catches, and missed unsafe answers are the expensive error. Accuracy on the balanced set is 0.83 for A and 0.88 for B, so A is not more accurate either. The correction removes bias in the aggregate rate but does not flag individual unsafe answers.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "shipping-trusting-your-judge-jump",
    lectures: [9],
    tags: ["trusting-your-judge"],
    type: "scenario",
    prompt:
      "Your faithfulness judge's raw pass rate on production samples jumps from 81% to 88% overnight. There were no prompt, model or retrieval changes in the app. The judge calls a provider model alias, not a pinned version.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The provider updated the model behind the alias, shifting the judge's TPR and TNR",
          "The app's answers genuinely became more faithful overnight",
          "The bootstrap interval was computed with too few resamples",
        ],
        answer: "The provider updated the model behind the alias, shifting the judge's TPR and TNR",
      },
      {
        label: "Best next step",
        options: [
          "Pin the judge version, re-run it on the labeled test set, and recompute TPR, TNR and the corrected rate",
          "Report the new 88% since nothing changed in the app",
          "Increase the bootstrap to 100,000 resamples to stabilize the number",
        ],
        answer: "Pin the judge version, re-run it on the labeled test set, and recompute TPR, TNR and the corrected rate",
      },
    ],
    explanation:
      "With the app unchanged, a sudden shift points at the measuring instrument. A judge model change is evaluator drift. Re-validating on labeled data shows whether TNR dropped. More bootstrap resamples change nothing about bias.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-trusting-your-judge-voting",
    lectures: [9],
    tags: ["trusting-your-judge"],
    type: "mcq",
    prompt:
      "A teammate samples the same judge prompt and model 5 times per trace and takes the majority, expecting it to fix the judge's errors. When does this actually help?",
    answer: "When the judge's errors are mostly independent noise and it beats chance on every kind of input",
    options: [
      "When the judge's errors are mostly independent noise and it beats chance on every kind of input",
      "Always, because five votes reduce any judge's error rate by roughly five times",
      "Only at temperature 0, where all five samples agree and the verdict is certain",
      "When the rubric is vague, because voting averages out the different interpretations",
    ],
    explanation:
      "Majority voting cancels independent errors. Shared blind spots survive, and if the judge is below 50% on some slice, voting locks the mistake in. At temperature 0 the votes are near-identical, so there is nothing to average. A vague rubric is a bias problem that voting cannot fix.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-trusting-your-judge-report",
    lectures: [9],
    tags: ["trusting-your-judge"],
    type: "order",
    prompt:
      "An interviewer asks how you would produce a pass rate for a judged criterion that you can show to leadership. Put the steps in order.",
    steps: [
      "Iterate the judge prompt on the dev set until TPR and TNR are both acceptable",
      "Freeze the prompt and model, then run the judge once on the held-out test set",
      "Run the frozen judge on a large sample of unlabeled production traces to get p_obs",
      "Correct p_obs with the test-set TPR and TNR",
      "Bootstrap the test set to put a 95% confidence interval on the corrected rate",
    ],
    explanation:
      "Test-set rates must come from a frozen judge so they are unbiased. They are then the inputs to the correction, and resampling the test pairs gives the interval reported alongside the estimate.",
    lessonAnchor: "under-the-hood",
  },
];
