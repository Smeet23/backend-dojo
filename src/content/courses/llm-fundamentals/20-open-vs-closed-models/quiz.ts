import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "llmf-open-vs-closed-models-self-host-cost",
    lectures: [20],
    tags: ["open-vs-closed-models"],
    type: "number",
    prompt: "A self-hosted replica costs $5.40 per hour and serves 1,500 output tokens per second at full load. Over a day, its average utilization is 40%. What is its cost per 1 million tokens actually served, in dollars, to one decimal place? Ignore staff time.",
    answer: 2.5,
    unit: "$ per 1M tokens",
    explanation: "Tokens served per hour = 1,500 × 3,600 × 0.4 = 2.16M. $5.40 / 2.16M tokens = $2.50 per 1M tokens. At full utilization it would be $1.00, so idle capacity multiplies the cost by 1 / utilization.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "llmf-open-vs-closed-models-pick-for-constraints",
    lectures: [20],
    tags: ["open-vs-closed-models"],
    type: "scenario",
    prompt: "Two teams are choosing a model. Team A is a startup launching a document Q&A beta with unpredictable traffic of about 2M tokens a day and two engineers. Team B is a bank whose contract forbids sending customer data to any third-party processor. It runs 3B tokens a day of steady classification traffic and wants to fine-tune.",
    fields: [
      {
        label: "Best fit for Team A",
        options: [
          "A closed or hosted API, paying per token",
          "Self-hosted open-weight model on reserved GPUs",
          "Full fine-tuning of an open-weight 70B model before launch",
        ],
        answer: "A closed or hosted API, paying per token",
      },
      {
        label: "Best fit for Team B",
        options: [
          "Self-hosted open-weight model in its own environment, fine-tuned with LoRA",
          "A closed API with zero-data-retention terms",
          "A hosted open-weight API from a third-party inference provider",
        ],
        answer: "Self-hosted open-weight model in its own environment, fine-tuned with LoRA",
      },
    ],
    explanation: "Low, spiky volume and a tiny team favor per-token pricing with no ops. A no-third-party contract rules out every external API, even with zero retention, and high steady volume keeps self-hosted GPUs busy enough to be cheap.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "llmf-open-vs-closed-models-debug-overnight-regression",
    lectures: [20],
    tags: ["open-vs-closed-models"],
    type: "scenario",
    prompt: "Your extraction pipeline calls a provider's model through its \"latest\" alias. On Tuesday, the JSON parse-failure rate jumps from 0.2% to 4% with no code or prompt change on your side. The provider's changelog shows a new snapshot released Monday.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The alias now points to a new snapshot whose output format differs from the one your prompt was tuned on",
          "Your prompt cache expired, so the model saw a different prompt",
          "The provider's rate limit truncated responses in the middle of the JSON",
        ],
        answer: "The alias now points to a new snapshot whose output format differs from the one your prompt was tuned on",
      },
      {
        label: "Next step",
        options: [
          "Pin the previous snapshot version, then run your regression eval on the new one before migrating",
          "Switch to a self-hosted open-weight model immediately",
          "Raise max_tokens and retry failed calls until the JSON parses",
        ],
        answer: "Pin the previous snapshot version, then run your regression eval on the new one before migrating",
      },
    ],
    explanation: "Aliases move to new snapshots, and prompts tuned to one model can regress on the next. Pinning restores service, and a regression eval turns the migration into a measured change. Prompt caching does not change the prompt contents, and truncation would show up as a length stop reason.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "llmf-open-vs-closed-models-open-weight-vs-open-source",
    lectures: [20],
    tags: ["open-vs-closed-models"],
    type: "mcq",
    prompt: "A model's weights are downloadable under a custom license that includes an acceptable-use policy. The release includes inference code but no training data or training code. How should you describe it?",
    answer: "Open-weight, but not open-source under the OSI Open Source AI Definition",
    options: [
      "Open-weight, but not open-source under the OSI Open Source AI Definition",
      "Open-source, because anyone can download and run the weights",
      "Open-source, as long as commercial use is allowed below some user threshold",
      "Closed, because any use restriction makes a model proprietary",
    ],
    explanation: "The OSI definition requires freedoms to use, study, modify and share, plus training code and detailed data information. Downloadable weights alone make a model open-weight. Use restrictions do not make it closed, since you still hold and can run the weights.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "llmf-open-vs-closed-models-reduce-lock-in",
    lectures: [20],
    tags: ["open-vs-closed-models"],
    type: "multiple",
    prompt: "An interviewer asks how you would keep the option to switch between a closed API and an open-weight model later. Which practices help?",
    answers: [
      "Route all model calls through a gateway with one internal interface",
      "Pin model versions and keep a task eval suite you can run on any candidate model",
      "Keep prompts and output schemas in your own code rather than in a provider's hosted prompt store",
    ],
    options: [
      "Route all model calls through a gateway with one internal interface",
      "Pin model versions and keep a task eval suite you can run on any candidate model",
      "Keep prompts and output schemas in your own code rather than in a provider's hosted prompt store",
      "Use the provider's latest alias so you always get improvements without migrations",
      "Build core features on provider-only capabilities first, then port them later",
    ],
    explanation: "A gateway, pinned versions, a portable eval suite and self-owned prompts make switching a test run. Floating aliases cause unplanned changes, and leaning on provider-only features increases switching cost.",
    lessonAnchor: "likely-follow-ups",
  },
];
