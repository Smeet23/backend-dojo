import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-news-feed-fanout-rate",
    lectures: [25],
    tags: ["design-news-feed"],
    type: "number",
    prompt:
      "A network gets 40 million posts a day, and every post is fanned out on write to the author's followers, 300 on average. What is the average number of feed inserts per second? Use 86,400 seconds per day and round to the nearest thousand.",
    answer: 139000,
    unit: "inserts/s",
    explanation:
      "40M × 300 = 12 billion inserts a day. 12B ÷ 86,400 ≈ 138,889 a second, which rounds to 139,000. Peaks run several times higher, and one celebrity post alone can add tens of millions.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-news-feed-hybrid",
    lectures: [25],
    tags: ["design-news-feed"],
    type: "mcq",
    prompt:
      "Most accounts have a few hundred followers, but about 20,000 accounts have over a million, and the biggest has 120 million. Feeds must load in under 200 ms and show normal posts within 5 seconds. Which design fits?",
    options: [
      "Fan out on write for normal accounts, and merge posts from accounts above a follower threshold at read time",
      "Fan out on write for every account, using more fan-out workers for large ones",
      "Fan out on read for every account, querying each followee's recent posts per request",
      "Fan out on write for every account, but only to followers who were online in the last hour",
    ],
    answer:
      "Fan out on write for normal accounts, and merge posts from accounts above a follower threshold at read time",
    explanation:
      "The hybrid keeps reads to one cache lookup plus a few celebrity lists, and keeps write cost bounded. Pushing a 120M-follower post delays everyone queued behind it even with more workers. Pull-only is too slow for users who follow thousands, and dropping offline followers leaves their feeds empty.",
    lessonAnchor: "fan-out-on-write-on-read-or-hybrid",
  },
  {
    id: "sd-design-news-feed-lag",
    lectures: [25],
    tags: ["design-news-feed"],
    type: "scenario",
    prompt:
      "Users complain that friends' posts take 3–4 minutes to show up, but only at certain times. Each delay starts within seconds of a post by an account with 40M followers. Kafka consumer lag on the fan-out topic jumps from near zero to millions of messages at the same moments.",
    fields: [
      {
        label: "Cause",
        options: [
          "Fan-out of large accounts' posts floods the shared workers and queues everyone else's posts behind it",
          "The feed cache evicts entries too early, so posts disappear and reappear",
          "The ranker scores the new posts too low, so they sit below the first page",
        ],
        answer:
          "Fan-out of large accounts' posts floods the shared workers and queues everyone else's posts behind it",
      },
      {
        label: "Fix",
        options: [
          "Stop pushing posts from accounts above a follower threshold, merge them at read time, and isolate big fan-outs on their own workers",
          "Raise the feed cache cap from 800 to 5,000 entries per user",
          "Switch every account to pull at read time",
        ],
        answer:
          "Stop pushing posts from accounts above a follower threshold, merge them at read time, and isolate big fan-outs on their own workers",
      },
    ],
    explanation:
      "Lag that follows big-account posts means one fan-out of tens of millions of inserts is blocking the pipeline. Pulling those accounts at read time removes the burst. A bigger cache or ranking changes don't affect fan-out, and pull-only for everyone would slow every feed read.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-news-feed-ids-not-posts",
    lectures: [25],
    tags: ["design-news-feed"],
    type: "mcq",
    prompt: "Why do feed caches usually store post IDs per user and hydrate posts at read time, instead of storing full posts in every feed?",
    options: [
      "IDs keep each feed to a few KB, and edits or deletes change one post record instead of millions of feed copies",
      "Redis sorted sets can't hold strings longer than 8 bytes",
      "Hydration makes reads faster than reading a full post from the feed",
      "Storing IDs makes fan-out on write unnecessary",
    ],
    answer:
      "IDs keep each feed to a few KB, and edits or deletes change one post record instead of millions of feed copies",
    explanation:
      "A post fanned out to a million feeds would exist a million times if stored whole, and every edit would have to touch them all. Hydration adds a batched multi-get, so it's slightly slower, not faster. Sorted-set members can be long strings, and fan-out still writes the IDs.",
    lessonAnchor: "feed-cache-and-hydration",
  },
  {
    id: "sd-design-news-feed-scroll",
    lectures: [25],
    tags: ["design-news-feed"],
    type: "multiple",
    prompt:
      "The interviewer asks: \"While a user scrolls, new posts keep arriving. How do you avoid duplicates and gaps, and tell them about new posts?\" Which choices are sound? Select all that apply.",
    options: [
      "Paginate with an opaque cursor built from the last item's score and post ID",
      "Show a \"new posts\" hint from a cheap check of the feed head, and load them only when the user taps",
      "Filter deleted and blocked posts at hydration time instead of rewriting cached feeds",
      "Paginate with OFFSET and LIMIT on the user's feed list",
      "Insert new posts above the user's current position as soon as they arrive",
    ],
    answers: [
      "Paginate with an opaque cursor built from the last item's score and post ID",
      "Show a \"new posts\" hint from a cheap check of the feed head, and load them only when the user taps",
      "Filter deleted and blocked posts at hydration time instead of rewriting cached feeds",
    ],
    explanation:
      "A cursor anchors the next page to the last item seen, so new arrivals don't shift it, and filtering at read time keeps results correct without touching millions of caches. Offsets move as posts arrive and cause duplicates or skips, and inserting above the reader makes the page jump.",
    lessonAnchor: "likely-follow-ups",
  },
];
