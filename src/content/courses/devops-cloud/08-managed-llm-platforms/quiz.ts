import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-managed-llm-platforms-reservation",
    lectures: [8],
    tags: ["managed-llm-platforms"],
    type: "number",
    prompt:
      "On Bedrock, each request deducts input tokens + max_tokens from the TPM quota when it starts. Your model's quota is 140,000 TPM. Every request has 3,000 input tokens and max_tokens = 4,000. In a burst where no request finishes before the next starts, how many requests can start before the next one is throttled? Answer as a whole number.",
    answer: 20,
    unit: "requests",
    explanation:
      "Each request reserves 3,000 + 4,000 = 7,000 tokens up front. 140,000 ÷ 7,000 = 20. Cutting max_tokens to 1,000 lowers the reservation to 4,000, and 35 requests fit, with no change to billing.",
    lessonAnchor: "example",
  },
  {
    id: "devops-managed-llm-platforms-eu-steady",
    lectures: [8],
    tags: ["managed-llm-platforms"],
    type: "mcq",
    prompt:
      "A European insurer runs a claims assistant on Azure OpenAI in Microsoft Foundry. Prompts must be processed only within the EU. Traffic is steady at high volume from 8 a.m. to 8 p.m., and the product has a tight p95 latency SLO. Which deployment type fits best?",
    answer: "Data Zone Provisioned in an EU region",
    options: [
      "Data Zone Provisioned in an EU region",
      "Global Standard, because it has the highest quota and newest models",
      "Data Zone Standard in an EU region, with a quota increase",
      "Data Zone Batch in an EU region",
    ],
    explanation:
      "Data Zone types keep processing inside the EU data zone, and provisioned capacity gives reserved throughput with low latency variance for a steady load. Global Standard may process data in any region. Data Zone Standard meets residency but is best-effort under load. Batch has a 24-hour target, which doesn't fit an interactive assistant.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "devops-managed-llm-platforms-azure-burst",
    lectures: [8],
    tags: ["managed-llm-platforms"],
    type: "scenario",
    prompt:
      "An Azure OpenAI deployment has 100,000 TPM (600 RPM). A nightly job fans out 80 summarization requests at once every few minutes. Azure Monitor shows about 300 requests and 45,000 tokens per minute, well under the limits, yet many requests get 429. The x-ratelimit-limit-tokens header matches the configured 100,000.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "RPM is enforced over 1–10 second windows, and 80 requests in one second exceed the roughly 10 per second allowed",
          "Azure counts max_tokens against TPM, so each request reserves far more than it uses",
          "The shared pool has temporarily lowered the deployment's effective limit",
        ],
        answer: "RPM is enforced over 1–10 second windows, and 80 requests in one second exceed the roughly 10 per second allowed",
      },
      {
        label: "Best next step",
        options: [
          "Pace the job with a client-side limiter (about 10 requests per second) plus backoff that honors retry-after-ms, or move it to Global Batch",
          "Request a TPM quota increase, because 429s always mean quota is exhausted",
          "Retry every 429 immediately until it succeeds",
        ],
        answer: "Pace the job with a client-side limiter (about 10 requests per second) plus backoff that honors retry-after-ms, or move it to Global Batch",
      },
    ],
    explanation:
      "Per-minute totals are fine, so the bursts are the problem: 600 RPM is evaluated as about 10 requests per second. Azure counts actual tokens, not max_tokens, and the header shows no temporary reduction. Failed requests still count toward the limit, so immediate retries make throttling worse.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-managed-llm-platforms-misconceptions",
    lectures: [8],
    tags: ["managed-llm-platforms"],
    type: "multiple",
    prompt:
      "Which statements about managed LLM platforms are correct as of December 2026? Select all that apply.",
    answers: [
      "On Azure, approved PTU quota is a limit and does not guarantee that capacity is available in the region",
      "Bedrock batch inference is about 50% cheaper than on-demand, but jobs are not guaranteed to finish within the timeout",
      "On Gemini Standard PayGo, a 429 signals temporary contention for shared capacity rather than a fixed per-project quota",
    ],
    options: [
      "On Azure, approved PTU quota is a limit and does not guarantee that capacity is available in the region",
      "Bedrock batch inference is about 50% cheaper than on-demand, but jobs are not guaranteed to finish within the timeout",
      "On Gemini Standard PayGo, a 429 signals temporary contention for shared capacity rather than a fixed per-project quota",
      "Bedrock global cross-Region inference sends prompts over the public internet between Regions",
      "Bedrock Provisioned Throughput can be attached to a cross-Region inference profile for extra capacity",
    ],
    explanation:
      "Bedrock states that cross-Region traffic stays on the AWS network and is encrypted in transit. Inference profiles don't support Provisioned Throughput. The other three statements come straight from the platforms' current documentation.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-managed-llm-platforms-capacity-mix",
    lectures: [8],
    tags: ["managed-llm-platforms"],
    type: "scenario",
    prompt:
      "An interviewer asks: \"Your assistant has a steady daytime baseline of about 60% of peak, short spikes at 10 a.m., and a nightly job that re-summarizes 2 million tickets. There is no residency rule. Design the capacity plan.\"",
    fields: [
      {
        label: "Interactive traffic",
        options: [
          "Provisioned or reserved capacity sized to the steady baseline, with on-demand (priority if needed) absorbing spikes",
          "Provisioned capacity sized to the 10 a.m. peak so nothing ever goes to on-demand",
          "On-demand only, with a quota increase large enough for the peak",
        ],
        answer: "Provisioned or reserved capacity sized to the steady baseline, with on-demand (priority if needed) absorbing spikes",
      },
      {
        label: "Nightly re-summarization",
        options: [
          "Batch inference at about 50% off, started early enough that late completion doesn't block the morning",
          "Run it through the Priority on-demand tier overnight so it finishes as fast as possible",
          "Spread it across on-demand calls through the night with aggressive retries",
        ],
        answer: "Batch inference at about 50% off, started early enough that late completion doesn't block the morning",
      },
    ],
    explanation:
      "Reserved capacity pays off only at high, steady utilization, so size it to the baseline and let on-demand take short peaks. Sizing to the peak leaves expensive capacity idle most of the day. Offline jobs belong in batch for the discount and separate quota. The Priority tier charges a premium for latency that an overnight job doesn't need.",
    lessonAnchor: "interview-answer",
  },
];
