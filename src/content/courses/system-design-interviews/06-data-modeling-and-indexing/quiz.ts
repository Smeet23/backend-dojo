import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-data-modeling-btree-levels",
    lectures: [6],
    tags: ["data-modeling-and-indexing"],
    type: "number",
    prompt:
      "A B+ tree index has a fan-out of 500 keys per node. Using keys reachable ≈ 500^levels, what is the smallest number of levels that can index 1 billion rows? Answer as a whole number.",
    answer: 4,
    unit: "levels",
    explanation:
      "500^3 = 125 million, which is less than 1 billion, and 500^4 = 62.5 billion, which is enough. So 4 levels. With the top levels cached, a lookup costs one or two disk reads.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-data-modeling-store-choice",
    lectures: [6],
    tags: ["data-modeling-and-indexing"],
    type: "mcq",
    prompt:
      "You must store IoT sensor readings: 2M devices each send a reading every 10 seconds, data is kept for 2 years, and the only queries are \"readings for device X between time A and time B\". There are no cross-device transactions. Which model fits best?",
    answer: "A wide-column store with device_id as the partition key and timestamp as the clustering key",
    options: [
      "A wide-column store with device_id as the partition key and timestamp as the clustering key",
      "A single normalized Postgres table with a B-tree index on (timestamp, device_id)",
      "A document store with one document per device holding an array of all readings",
      "A graph database with one node per reading linked to its device",
    ],
    explanation:
      "That is about 200,000 append-only writes per second read by key plus time range, the wide-column sweet spot. Leading the index with timestamp breaks per-device seeks and one Postgres primary will not hold this volume, an ever-growing array per document hits size limits, and a graph adds nothing for range reads.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "sd-data-modeling-slow-query",
    lectures: [6],
    tags: ["data-modeling-and-indexing"],
    type: "scenario",
    prompt:
      "The query SELECT * FROM orders WHERE user_id = 42 AND status = 'paid' ORDER BY created_at DESC LIMIT 20 takes 900 ms on a 50M-row table. The only index is on (created_at, user_id). EXPLAIN ANALYZE shows the index being walked from newest to oldest with \"Rows Removed by Filter: 1,800,000\".",
    fields: [
      {
        label: "Cause",
        options: [
          "The index leads with the range/sort column, so it cannot seek to user 42 and filters millions of entries",
          "Table statistics are stale, so the planner misestimates the row count",
          "SELECT * prevents any index from being used",
        ],
        answer: "The index leads with the range/sort column, so it cannot seek to user 42 and filters millions of entries",
      },
      {
        label: "Fix",
        options: [
          "Create an index on (user_id, status, created_at DESC): equality columns first, then the sort column",
          "Add a separate single-column index on status",
          "Run VACUUM FULL on the table",
        ],
        answer: "Create an index on (user_id, status, created_at DESC): equality columns first, then the sort column",
      },
    ],
    explanation:
      "Only leftmost prefixes can seek, so equality filters must come before the range or sort column. Then the database seeks to (42, paid) and reads 20 entries already in order. A status index is unselective, and vacuuming does not change the index shape.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-data-modeling-lsm-mechanism",
    lectures: [6],
    tags: ["data-modeling-and-indexing"],
    type: "mcq",
    prompt: "Why does an LSM-tree engine such as Cassandra or RocksDB sustain higher write throughput than a B-tree engine?",
    answer: "Writes go to a sequential log and an in-memory table and are flushed as sorted files, so no random in-place page updates happen on the write path",
    options: [
      "Writes go to a sequential log and an in-memory table and are flushed as sorted files, so no random in-place page updates happen on the write path",
      "LSM trees skip durability and acknowledge writes before anything reaches disk",
      "LSM trees keep no sorted order, so there is nothing to maintain on insert",
      "LSM trees store each key in exactly one file, so reads and writes are both cheaper",
    ],
    explanation:
      "The write-ahead log keeps LSM writes durable, and SSTables are sorted. The cost moves to reads, which may check several SSTables, and to background compaction, so reads are not cheaper.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-data-modeling-second-access-pattern",
    lectures: [6],
    tags: ["data-modeling-and-indexing"],
    type: "mcq",
    prompt:
      "Interviewer follow-up: messages are partitioned by conversation_id across 64 shards. Product now wants \"list a user's conversations, newest activity first\", called on every app open. What do you propose?",
    answer: "A second table, conversations_by_user, keyed by user_id and sorted by last activity, updated when a message is sent",
    options: [
      "A second table, conversations_by_user, keyed by user_id and sorted by last activity, updated when a message is sent",
      "A local secondary index on participant user_id in each shard, queried across all 64 shards",
      "Re-partition the messages table by user_id instead of conversation_id",
      "Scan recent messages on every shard and group them by conversation in the API",
    ],
    explanation:
      "A hot access pattern deserves its own denormalized table, so each read hits one partition. A local index forces scatter-gather to all 64 shards on every app open, re-partitioning breaks the main message query, and scanning is far too slow.",
    lessonAnchor: "under-the-hood",
  },
];
