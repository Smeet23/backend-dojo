import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-url-shortener-storage-estimate",
    lectures: [22],
    tags: ["design-url-shortener"],
    type: "number",
    prompt:
      "A shortener creates 50 million links a day and keeps every link for 10 years (use 365-day years). Each record takes 500 bytes. How much storage do the records need before replication, in TB (1 TB = 10^12 bytes)? Round to the nearest whole TB.",
    answer: 91,
    unit: "TB",
    explanation:
      "50M × 365 × 10 = 182.5 billion records. 182.5B × 500 bytes = 91.25 × 10^12 bytes ≈ 91 TB. With a replication factor of 3 that becomes about 274 TB, which is why the store is partitioned.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-url-shortener-code-strategy",
    lectures: [22],
    tags: ["design-url-shortener"],
    type: "mcq",
    prompt:
      "Your shortener runs 40 API servers creating 1,200 links a second. Codes must be 7 characters, never collide, and not let anyone guess other users' links. You want no coordination on the hot path of a create. Which code strategy fits best?",
    options: [
      "Each server leases a block of 1M IDs from a small consistent store and base62-encodes each ID after a bijective scramble",
      "Base62-encode a SHA-256 of the long URL and keep the first 7 characters",
      "Use a single auto-increment column in one database and base62-encode it",
      "Generate Snowflake IDs on each server and base62-encode them",
    ],
    answer:
      "Each server leases a block of 1M IDs from a small consistent store and base62-encodes each ID after a bijective scramble",
    explanation:
      "Leased ranges need coordination only once per million creates, and the scramble keeps codes unique while hiding their order. Truncated hashes collide after about 2 million links, a single counter is a bottleneck and a single point of failure, and 64-bit Snowflake IDs need 11 base62 characters.",
    lessonAnchor: "generating-the-short-code",
  },
  {
    id: "sd-design-url-shortener-db-hammered",
    lectures: [22],
    tags: ["design-url-shortener"],
    type: "scenario",
    prompt:
      "Redirect p99 jumps from 20 ms to 400 ms. The cache hit rate fell from 95% to 60%. Database reads tripled, and almost all of the new reads return no row. Logs show a few hundred IPs requesting random 7-character codes.",
    fields: [
      {
        label: "Cause",
        options: [
          "Requests for codes that don't exist miss the cache every time and fall through to the database",
          "A viral link has overloaded a single cache shard",
          "The cache TTL is longer than the links' remaining lifetime",
        ],
        answer: "Requests for codes that don't exist miss the cache every time and fall through to the database",
      },
      {
        label: "Next step",
        options: [
          "Cache not-found results briefly, rate-limit per IP, and check a Bloom filter of existing codes before the database",
          "Switch the redirect status from 302 to 301 so browsers cache the result",
          "Add read replicas to the database and keep the cache as it is",
        ],
        answer:
          "Cache not-found results briefly, rate-limit per IP, and check a Bloom filter of existing codes before the database",
      },
    ],
    explanation:
      "Misses that return no row point to scans for codes that don't exist, which a normal cache never stores. Negative caching and a Bloom filter stop them at the cache layer, and rate limits cut off the scanners. A 301 doesn't help with codes that don't exist, and replicas only spread the waste.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-url-shortener-302-why",
    lectures: [22],
    tags: ["design-url-shortener"],
    type: "mcq",
    prompt: "Why do commercial shorteners usually return 302 (or 307) instead of 301 for redirects?",
    options: [
      "Browsers do not cache a 302 by default, so every click reaches the service and links can be expired or disabled",
      "A 302 is faster because the browser skips the DNS lookup for the destination",
      "Search engines refuse to follow 301 redirects from shortened domains",
      "A 301 response cannot include a Location header for cross-domain targets",
    ],
    answer:
      "Browsers do not cache a 302 by default, so every click reaches the service and links can be expired or disabled",
    explanation:
      "A 301 is often cached by the browser indefinitely, so repeat clicks bypass the service, which loses analytics and makes takedowns unreliable. Both codes carry a Location header to any domain, and neither changes DNS behaviour.",
    lessonAnchor: "redirect-status-301-or-302",
  },
  {
    id: "sd-design-url-shortener-viral-link",
    lectures: [22],
    tags: ["design-url-shortener"],
    type: "multiple",
    prompt:
      "A celebrity posts one of your short links, and that single code now takes 30% of all redirect traffic. Which changes protect the redirect path? Select all that apply.",
    options: [
      "Add a short-TTL in-process cache on each redirect server",
      "Let the CDN or edge answer the redirect for the hottest codes",
      "Replicate the hot key across several cache shards",
      "Switch that code's storage to a strongly consistent multi-region transaction",
      "Increment an exact click counter in the database on every redirect",
    ],
    answers: [
      "Add a short-TTL in-process cache on each redirect server",
      "Let the CDN or edge answer the redirect for the hottest codes",
      "Replicate the hot key across several cache shards",
    ],
    explanation:
      "Links are immutable, so copying the hot key closer to users or onto more nodes is safe and spreads the load. Strong multi-region transactions add latency to reads that need none, and a per-click counter update turns the hot link into a hot database row.",
    lessonAnchor: "scaling-reads-cache-edge-and-hot-keys",
  },
];
