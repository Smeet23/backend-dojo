import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-sharding-and-consistent-hashing-mod-n-move",
    lectures: [10],
    tags: ["sharding-and-consistent-hashing"],
    type: "number",
    prompt:
      "A cache cluster holds 110 million keys on 10 nodes, placed with hash(key) % N. You add an 11th node. Assuming a uniform hash, about how many million keys change owner? Whole number of millions.",
    answer: 100,
    unit: "million keys",
    explanation:
      "Going from N to N+1 under mod-N, a key keeps its owner for only about 1/(N+1) of hash values, so about N/(N+1) = 10/11 of keys move: 110M × 10/11 = 100M. Consistent hashing would move about 1/11, or 10M.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-sharding-and-consistent-hashing-saas-key",
    lectures: [10],
    tags: ["sharding-and-consistent-hashing"],
    type: "mcq",
    prompt:
      "A B2B SaaS app has 20,000 tenants. Almost every query is scoped to one tenant, admins must be able to export or delete one tenant's data, and the three largest tenants each generate about 8% of all writes. Which sharding plan fits best?",
    answer: "Shard by tenant_id through a directory, and give the largest tenants dedicated shards",
    options: [
      "Shard by tenant_id through a directory, and give the largest tenants dedicated shards",
      "Shard by hash of each row's primary key so every shard gets equal writes",
      "Range-shard by created_at so old data can be archived by dropping shards",
      "Shard by hash of tenant_id with plain mod N and no overrides",
    ],
    explanation:
      "Tenant-scoped queries and exports want one tenant per shard, and a directory lets the few huge tenants move to their own shards. Row-level hashing turns every tenant query into scatter-gather, created_at makes the newest shard hot, and plain mod N has no way to isolate the big tenants and remaps almost everything on growth.",
    lessonAnchor: "likely-follow-ups",
  },
  {
    id: "sd-sharding-and-consistent-hashing-hot-shard",
    lectures: [10],
    tags: ["sharding-and-consistent-hashing"],
    type: "scenario",
    prompt:
      "An events table in a range-partitioned database uses (event_time, event_id) as its key. Ingest is 50,000 writes per second. Metrics show one node at 98% CPU handling nearly all writes, while the other 11 nodes are under 10%. Every few hours the hot node changes.",
    fields: [
      {
        label: "Cause",
        options: [
          "The key leads with a monotonic timestamp, so all new writes land in the last range",
          "The cluster has too few virtual nodes, so arcs are uneven",
          "One tenant is sending most of the events",
        ],
        answer: "The key leads with a monotonic timestamp, so all new writes land in the last range",
      },
      {
        label: "Fix",
        options: [
          "Prefix the key with a hash bucket, such as (hash(source_id) % 16, event_time), so writes spread over ranges",
          "Add more nodes so the last range is smaller",
          "Switch the table to synchronous replication",
        ],
        answer: "Prefix the key with a hash bucket, such as (hash(source_id) % 16, event_time), so writes spread over ranges",
      },
    ],
    explanation:
      "Sequential keys always append to the newest range, and that range moves as it splits, so the hot node changes over time. A hashed prefix spreads concurrent writes. More nodes do not help because the newest range still sits on one node.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-sharding-and-consistent-hashing-vnodes",
    lectures: [10],
    tags: ["sharding-and-consistent-hashing"],
    type: "multiple",
    prompt:
      "What do virtual nodes add to a consistent-hashing ring? Select all that apply.",
    answers: [
      "Each physical node's share of keys gets close to 1/N",
      "A failed node's keys spread across all survivors instead of one neighbour",
      "Bigger machines can take a proportionally larger share by owning more points",
    ],
    options: [
      "Each physical node's share of keys gets close to 1/N",
      "A failed node's keys spread across all survivors instead of one neighbour",
      "Bigger machines can take a proportionally larger share by owning more points",
      "A single hot key's traffic is spread across several nodes",
      "Adding a node no longer moves any existing keys",
    ],
    explanation:
      "Many small arcs per machine even out shares, scatter a failed node's load and allow weighting. A single key still has exactly one owner, and a new node must still take over about 1/N of keys.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-sharding-and-consistent-hashing-reshard-order",
    lectures: [10],
    tags: ["sharding-and-consistent-hashing"],
    type: "order",
    prompt:
      "The interviewer asks how you would move a set of logical partitions to a new shard with no downtime. Put the steps in order.",
    steps: [
      "Add the new shard and plan which logical partitions it will own",
      "Backfill a copy of those partitions in the background, throttled",
      "Replay changes made during the copy from CDC until the copy is caught up",
      "Verify row counts and checksums for each moved partition",
      "Switch routing for those partitions to the new shard",
      "Delete the old copies after a safety window",
    ],
    explanation:
      "Copy, catch up and verify before any reads or writes move, then flip routing and only later delete. Flipping before the copy has caught up loses recent writes, and deleting early removes your rollback path.",
    lessonAnchor: "under-the-hood",
  },
];
