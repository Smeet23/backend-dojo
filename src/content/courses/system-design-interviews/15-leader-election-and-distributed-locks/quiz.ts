import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-leader-election-and-distributed-locks-concurrent-locks",
    lectures: [15],
    tags: ["leader-election-and-distributed-locks"],
    type: "number",
    prompt:
      "An inventory service takes one distributed lock per reservation. At peak it makes 20,000 acquisitions per second, and each lock is held for 150 ms on average. Using Little's law, how many locks are held at the same moment on average? Answer as a whole number.",
    answer: 3000,
    unit: "locks",
    explanation:
      "Locks held at once = arrival rate × hold time = 20,000 × 0.15 = 3,000. At a few hundred bytes each that is about 1 MB, so the lock store is limited by operations per second, not memory.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-leader-election-and-distributed-locks-pick-store",
    lectures: [15],
    tags: ["leader-election-and-distributed-locks"],
    type: "mcq",
    prompt:
      "A payouts service must ensure only one worker sends each merchant's daily settlement. A double send moves real money. The team already runs a single Redis primary with an async replica and an etcd cluster for Kubernetes. Which design fits best?",
    answer: "Take the lock as an etcd lease, and pass its revision as a fencing token that the payouts table checks on every write",
    options: [
      "Take the lock as an etcd lease, and pass its revision as a fencing token that the payouts table checks on every write",
      "Use Redis SET NX PX with a 60-second TTL and a compare-and-delete release",
      "Use Redlock across the Redis primary and its replica",
      "Run the job on one fixed replica so no lock is needed",
    ],
    explanation:
      "Money makes this a correctness lock, so it needs a majority-committed store and fencing at the resource. A single async-replicated Redis can grant the lock twice after failover, Redlock needs independent primaries and still has no fencing token, and pinning to one replica gives up availability.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-leader-election-and-distributed-locks-zombie",
    lectures: [15],
    tags: ["leader-election-and-distributed-locks"],
    type: "scenario",
    prompt:
      "A cleanup job holds a Redis lock with a 10 s TTL, renewed every 3 s. Twice this week, two workers deleted the same files concurrently. JVM logs on one worker show an 18-second stop-the-world GC pause just before each incident, and the lock acquire and release code is a correct SET NX PX plus a compare-and-delete script.",
    fields: [
      {
        label: "Cause",
        options: [
          "The paused worker's lease expired, another worker acquired the lock, and the first resumed still believing it held it",
          "The compare-and-delete script let the second worker delete the first worker's lock",
          "Redis evicted the lock key because maxmemory was reached",
        ],
        answer: "The paused worker's lease expired, another worker acquired the lock, and the first resumed still believing it held it",
      },
      {
        label: "Fix",
        options: [
          "Issue a fencing token on each acquire and have the storage layer reject operations with a lower token than it has seen",
          "Renew the lease every 1 s instead of every 3 s",
          "Raise the TTL to 20 s so it covers the longest observed pause",
        ],
        answer: "Issue a fencing token on each acquire and have the storage layer reject operations with a lower token than it has seen",
      },
    ],
    explanation:
      "The renewal thread freezes during the pause too, so faster renewal cannot help, and a longer TTL only moves the threshold until the next longer pause. Fencing at the resource rejects the stale holder regardless of how long it was frozen.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-leader-election-and-distributed-locks-quorum",
    lectures: [15],
    tags: ["leader-election-and-distributed-locks"],
    type: "mcq",
    prompt:
      "A 5-node Raft cluster is split by a network partition into a group of 2 and a group of 3. Which statement about leadership is correct?",
    answer: "Only the 3-node side can elect a leader and commit writes, because a candidate needs votes from a majority of all 5 nodes",
    options: [
      "Only the 3-node side can elect a leader and commit writes, because a candidate needs votes from a majority of all 5 nodes",
      "Each side elects its own leader, and the logs are merged when the partition heals",
      "The node with the highest ID becomes leader on each side",
      "Neither side can elect a leader until the partition heals",
    ],
    explanation:
      "A majority of 5 is 3, and two disjoint groups cannot both contain 3 nodes, so at most one leader exists. The 2-node side cannot win an election and stops committing. Highest-ID election is the bully algorithm, which does split-brain under partitions.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-leader-election-and-distributed-locks-avoid-lock",
    lectures: [15],
    tags: ["leader-election-and-distributed-locks"],
    type: "multiple",
    prompt:
      "Interviewer: \"Each order must be shipped exactly once, and three workers may pick up the same order event. How could you avoid a distributed lock entirely?\" Select all that work.",
    answers: [
      "Insert a shipment row with a unique constraint on order_id and skip the work when the insert conflicts",
      "Route all events for an order to one queue partition keyed by order_id, so a single consumer handles them in order",
      "Use a conditional update: UPDATE orders SET status = 'shipping' WHERE id = ? AND status = 'paid', and proceed only if one row changed",
    ],
    options: [
      "Insert a shipment row with a unique constraint on order_id and skip the work when the insert conflicts",
      "Route all events for an order to one queue partition keyed by order_id, so a single consumer handles them in order",
      "Use a conditional update: UPDATE orders SET status = 'shipping' WHERE id = ? AND status = 'paid', and proceed only if one row changed",
      "Have each worker sleep a random 0–500 ms before shipping so they rarely collide",
      "Check whether a shipment row exists with SELECT, then INSERT one if not",
    ],
    explanation:
      "Unique constraints, single-owner partitions and compare-and-set updates all make the database or broker arbitrate, with no lease that can expire. Random sleeps only make collisions rarer, and SELECT-then-INSERT is a check-then-act race.",
    lessonAnchor: "likely-follow-ups",
  },
];
