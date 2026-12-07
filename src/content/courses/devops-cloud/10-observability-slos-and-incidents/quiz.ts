import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-observability-slos-burn-hours",
    lectures: [10],
    tags: ["observability-slos-and-incidents"],
    type: "number",
    prompt:
      "Your chat API has a 99.9% availability SLO over a 30-day window. For the last hour, 1.44% of requests have failed, and the rate is steady. If it stays at that rate, how many hours until the entire 30-day error budget is spent? Treat 30 days as 720 hours. Whole number.",
    answer: 50,
    unit: "hours",
    explanation:
      "Burn rate = 0.0144 ÷ (1 − 0.999) = 14.4. Time to empty = 720 h ÷ 14.4 = 50 hours. That is why 14.4 over a 1-hour window is the standard fast-burn page threshold: one hour spends 2% of the budget.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-observability-slos-alert-choice",
    lectures: [10],
    tags: ["observability-slos-and-incidents"],
    type: "mcq",
    prompt:
      "Your on-call gets about 30 pages a week from a rule that fires when the 5-minute error rate passes 1%. Most clear on their own, and a real two-hour slow degradation last month never paged. The service has a 99.9% SLO over 30 days. What alerting setup should replace it?",
    answer: "Multiwindow burn-rate alerts: page at 14.4× over 1 h and 5 min, and 6× over 6 h and 30 min; ticket at 1× over 3 days and 6 h",
    options: [
      "Multiwindow burn-rate alerts: page at 14.4× over 1 h and 5 min, and 6× over 6 h and 30 min; ticket at 1× over 3 days and 6 h",
      "Raise the threshold to a 5% error rate over 5 minutes so only big outages page",
      "Page when error rate passes 1% for 30 consecutive minutes",
      "Page on pod restarts and CPU above 80%, since those come before errors",
    ],
    explanation:
      "Burn-rate alerts scale with how fast the budget is being spent. The short window stops stale pages and the slow-burn alert catches degradations. A higher threshold misses slow burns, a long single window is slow to detect and slow to clear, and CPU or restarts are causes that page without user impact.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-observability-slos-quality-debug",
    lectures: [10],
    tags: ["observability-slos-and-incidents"],
    type: "scenario",
    prompt:
      "After Tuesday's deploy of prompt version v14, availability is 99.97%, p95 TTFT is unchanged at 0.9 s, and errors are flat. But the groundedness pass rate on sampled traffic fell from 91% to 76%, and thumbs-down rose 2×. Nothing paged.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The v14 prompt change made answers less faithful to retrieved context, which availability and latency SLIs cannot see",
          "The provider silently throttled requests, which lowered answer quality",
          "The groundedness judge drifted on its own, because nothing else changed",
        ],
        answer: "The v14 prompt change made answers less faithful to retrieved context, which availability and latency SLIs cannot see",
      },
      {
        label: "Best next step",
        options: [
          "Roll back to v13 behind the prompt flag, confirm groundedness recovers, then add a quality SLO with a burn alert",
          "Leave v14 live and collect another week of data before acting",
          "Raise the TTFT threshold so the deploy shows up in the latency SLO",
        ],
        answer: "Roll back to v13 behind the prompt flag, confirm groundedness recovers, then add a quality SLO with a burn alert",
      },
    ],
    explanation:
      "The drop lines up with the prompt deploy, and throttling would show up as 429s and latency. Mitigate first with a rollback, then close the gap: a quality SLI on sampled traffic, sliced by prompt version, with its own alert.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-observability-slos-percentiles",
    lectures: [10],
    tags: ["observability-slos-and-incidents"],
    type: "mcq",
    prompt:
      "Each of your 10 pods reports its own p99 latency. A teammate computes the service p99 as the average of the 10 values. Why is that wrong, and what's correct?",
    answer: "Percentiles don't average; sum the histogram buckets across pods and compute the quantile from the combined histogram",
    options: [
      "Percentiles don't average; sum the histogram buckets across pods and compute the quantile from the combined histogram",
      "It is correct when pods get equal traffic, because the load balancer spreads the tail evenly",
      "Take the maximum of the 10 p99 values instead, which is the true service p99",
      "Use the average latency instead, since it is stable across pods and easier to alert on",
    ],
    explanation:
      "A quantile of combined data is not the mean of per-pod quantiles, even with equal traffic, because tails are uneven. The max over-reports. Averages hide the tail entirely. Aggregating histogram buckets first is the correct method.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-observability-slos-incident-order",
    lectures: [10],
    tags: ["observability-slos-and-incidents"],
    type: "order",
    prompt:
      "The fast-burn alert pages you at 2 a.m., 20 minutes after a deploy. Put your response in order.",
    steps: [
      "Acknowledge the page and check the SLO dashboard to confirm user impact",
      "Declare an incident with a severity and open a channel",
      "Roll back the last deploy to mitigate",
      "Confirm the SLI recovers and post a status update",
      "Write a blameless postmortem with owned action items",
    ],
    explanation:
      "Confirm impact, organize, then mitigate before digging for root cause, since a rollback is the fastest fix when a deploy is the likely trigger. Verify recovery, communicate, and learn afterwards in a blameless postmortem.",
    lessonAnchor: "under-the-hood",
  },
];
