import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-caching-at-scale-node-loss-db-load",
    lectures: [9],
    tags: ["caching-at-scale"],
    type: "number",
    prompt:
      "A cache-aside service serves 40,000 reads per second with a 99% hit rate. Keys are spread evenly over 5 Redis shards with no replicas. One shard dies, and every read for its keys becomes a miss until it is replaced. Reads for the other shards keep their 99% hit rate. How many reads per second now reach the database? Whole number.",
    answer: 8320,
    unit: "rps",
    explanation:
      "The dead shard held 1/5 of keys: 40,000 × 0.2 = 8,000 misses. The other 32,000 rps still miss 1%: 320. Total 8,320 rps, 26× the normal 320 rps. Size the database, or protect it, for this case.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-caching-at-scale-write-pattern",
    lectures: [9],
    tags: ["caching-at-scale"],
    type: "mcq",
    prompt:
      "A video platform records about 2 million view events per second. Counts shown to users may lag by a few seconds, and losing a few seconds of counts in a rare cache crash is acceptable. The database cannot take 2 million writes per second. Which cache write pattern fits?",
    answer: "Write-back: increment in the cache and flush aggregated counts to the database in batches",
    options: [
      "Write-back: increment in the cache and flush aggregated counts to the database in batches",
      "Write-through: write each increment to the cache and the database synchronously",
      "Cache-aside: write each increment to the database, then delete the cached count",
      "Write-around: write each increment to the database only and fill the cache on reads",
    ],
    explanation:
      "Write-back turns millions of increments into a few batched database writes, and the stated loss tolerance covers its crash risk. The other three all send every increment to the database, which it cannot absorb.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-caching-at-scale-periodic-spike",
    lectures: [9],
    tags: ["caching-at-scale"],
    type: "scenario",
    prompt:
      "Every 60 seconds, database CPU jumps to 95% for about half a second, then drops back to 20%. Query logs show hundreds of identical SELECTs for the homepage feed in each spike. The feed is cached in Redis with a fixed 60-second TTL and read about 3,000 times per second.",
    fields: [
      {
        label: "Cause",
        options: [
          "A cache stampede: when the hot key expires, every concurrent reader misses and rebuilds it",
          "Redis evicts the key under memory pressure every minute",
          "Replication lag makes the database slow every 60 seconds",
        ],
        answer: "A cache stampede: when the hot key expires, every concurrent reader misses and rebuilds it",
      },
      {
        label: "Best fix",
        options: [
          "Let one request rebuild (lock or single flight) and serve the stale value to others, refreshing before expiry",
          "Raise the TTL to 10 minutes so the spike happens less often",
          "Add read replicas so the duplicate queries are spread out",
        ],
        answer: "Let one request rebuild (lock or single flight) and serve the stale value to others, refreshing before expiry",
      },
    ],
    explanation:
      "The spike period matches the TTL and the queries are identical, which is the stampede signature. A longer TTL only makes the spikes rarer, and replicas still run hundreds of redundant queries; coalescing plus stale-while-revalidate removes them.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-caching-at-scale-delete-not-set",
    lectures: [9],
    tags: ["caching-at-scale"],
    type: "mcq",
    prompt:
      "In a cache-aside system, why do strong candidates say \"update the database, then delete the key\" instead of \"update the database, then set the new value in the cache\"?",
    answer: "Two concurrent writers can apply their cache sets in the opposite order to their database writes, leaving an older value cached",
    options: [
      "Two concurrent writers can apply their cache sets in the opposite order to their database writes, leaving an older value cached",
      "Redis DEL is faster than SET, so it shortens the write path",
      "Setting a value resets its TTL, which makes the key live forever",
      "Deleting guarantees that no reader can ever see stale data",
    ],
    explanation:
      "Sets can race and cache a value older than the database. Deletes are idempotent and order-independent, so the next reader loads the current row. Delete still leaves a rare race, which TTLs or versioned writes bound, so it is not a total guarantee.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-caching-at-scale-hot-key-fixes",
    lectures: [9],
    tags: ["caching-at-scale"],
    type: "multiple",
    prompt:
      "One celebrity profile gets 200,000 reads per second, and the Redis shard that owns it is at 100% CPU while the other shards sit at 15%. Which changes directly reduce load on that shard? Select all that apply.",
    answers: [
      "Cache the profile in each app server's memory with a 1-second TTL",
      "Store copies under suffixed keys (profile:celeb#0 to #9) and read one at random",
      "Serve reads of that key from the shard's replicas",
    ],
    options: [
      "Cache the profile in each app server's memory with a 1-second TTL",
      "Store copies under suffixed keys (profile:celeb#0 to #9) and read one at random",
      "Serve reads of that key from the shard's replicas",
      "Add more virtual nodes so keys spread more evenly",
      "Switch the eviction policy from LRU to LFU",
    ],
    explanation:
      "A local cache, split copies and replica reads all spread one key's traffic across more machines. Virtual nodes balance key counts, but the key still has one owner, and eviction policy does not change where reads go.",
    lessonAnchor: "under-the-hood",
  },
];
