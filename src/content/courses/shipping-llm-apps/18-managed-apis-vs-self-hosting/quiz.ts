import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-managed-vs-self-hosting-gpu-memory",
    lectures: [18],
    tags: ["managed-apis-vs-self-hosting"],
    type: "number",
    prompt:
      "You self-host an 8B-parameter model with fp16 weights (2 bytes per parameter). Its KV cache takes 0.125 MB per token. You need 32 concurrent sequences of 4,000 tokens each. Using 1 GB = 1,000 MB and 8B parameters × 2 bytes = 16 GB, how many GB do weights plus KV cache need, ignoring runtime overhead? Answer as a whole number.",
    answer: 32,
    unit: "GB",
    explanation:
      "Weights: 8B × 2 bytes = 16 GB. KV cache: 32 × 4,000 tokens × 0.125 MB = 16,000 MB = 16 GB. Total 32 GB, before 10–20% overhead, so it needs a 48 GB or 80 GB GPU, not a 24 GB one.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-managed-vs-self-hosting-residency",
    lectures: [18],
    tags: ["managed-apis-vs-self-hosting"],
    type: "mcq",
    prompt:
      "An EU insurer requires that prompts with customer data are processed inside the EU. Traffic is bursty, about 1M tokens a day, and the team has no GPU experience. A suitable model is available in Azure's EU data zone. What do you recommend?",
    answer: "A Data Zone Standard deployment in an EU region, pay per token, behind a private endpoint",
    options: [
      "A Data Zone Standard deployment in an EU region, pay per token, behind a private endpoint",
      "A Global Standard deployment, because it has the highest quota and lowest price",
      "Self-host an open-weight model on rented GPUs in an EU region",
      "Data Zone Provisioned capacity sized for the busiest hour",
    ],
    explanation:
      "Data Zone types process inference only inside the chosen data zone, and pay-per-token suits low, bursty volume. Global deployments may process prompts in any region. Self-hosting at 1M tokens a day leaves GPUs mostly idle with no team to run them, and provisioned capacity sized for peak would sit unused most of the day.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-managed-vs-self-hosting-idle-gpus",
    lectures: [18],
    tags: ["managed-apis-vs-self-hosting"],
    type: "scenario",
    prompt:
      "Six months after moving to a self-hosted open model to save money, finance reports that cost per million tokens is three times the old API price. Load tests showed the expected throughput. Dashboards show GPUs at about 20% average utilization, busy in office hours and idle at night, with a fixed replica count sized for peak.",
    fields: [
      {
        label: "Root cause",
        options: [
          "Cost per token scales with 1 / utilization, and capacity sized for peak sits idle most of the day",
          "The open model generates more output tokens than the API model did",
          "The GPUs are memory-bound during decode, so they produce fewer tokens than the load test",
        ],
        answer: "Cost per token scales with 1 / utilization, and capacity sized for peak sits idle most of the day",
      },
      {
        label: "Best next step",
        options: [
          "Autoscale replicas on queue depth with a low night-time floor, and send peak overflow to a managed API",
          "Autoscale on GPU utilization so idle replicas are removed",
          "Quantize the model to int4 so each GPU fits more sequences",
        ],
        answer: "Autoscale replicas on queue depth with a low night-time floor, and send peak overflow to a managed API",
      },
    ],
    explanation:
      "Throughput matched the load test, so the per-token price is high because GPUs are paid for while idle. Scaling on queue depth tracks real demand. GPU utilization is a poor signal for vLLM-style servers, and quantization raises capacity that is already unused.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-managed-vs-self-hosting-misconceptions",
    lectures: [18],
    tags: ["managed-apis-vs-self-hosting"],
    type: "mcq",
    prompt:
      "A teammate says: \"We'll use a cloud-managed model in our home region, so we meet data residency.\" Which point is the key thing to check?",
    answer: "Whether the deployment type processes inference only in that region or zone, since global and cross-region options may route prompts elsewhere",
    options: [
      "Whether the deployment type processes inference only in that region or zone, since global and cross-region options may route prompts elsewhere",
      "Whether data at rest is encrypted, since encryption at rest is what residency rules cover",
      "Whether the model's weights were trained in that region",
      "Whether the API endpoint's DNS name contains the region name",
    ],
    explanation:
      "Residency rules usually cover where prompts and responses are processed, not only where data is stored. Global and cross-region inference can send requests to other regions even when the resource lives in your home region. Encryption, training location and endpoint names don't decide processing location.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-managed-vs-self-hosting-capacity-mix",
    lectures: [18],
    tags: ["managed-apis-vs-self-hosting"],
    type: "multiple",
    prompt:
      "A SaaS product has a steady daytime base load, sharp evening spikes and a nightly job that summarizes all of the day's tickets. Which capacity choices fit? Select all that apply.",
    answers: [
      "Provisioned or reserved capacity sized to the steady base load",
      "On-demand pay-per-token for the evening spikes",
      "The batch API for the nightly summaries",
    ],
    options: [
      "Provisioned or reserved capacity sized to the steady base load",
      "On-demand pay-per-token for the evening spikes",
      "The batch API for the nightly summaries",
      "Provisioned capacity sized to the evening peak for all traffic",
      "The batch API for the evening spikes to halve their cost",
    ],
    explanation:
      "Reserve what stays busy, pay per token for bursts and use batch at about half price for work nobody waits on. Reserving for peak pays for idle capacity most of the day, and batch's hours of latency don't suit live users.",
    lessonAnchor: "interview-answer",
  },
];
