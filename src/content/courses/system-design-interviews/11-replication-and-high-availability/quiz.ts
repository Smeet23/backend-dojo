import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-replication-and-high-availability-downtime",
    lectures: [11],
    tags: ["replication-and-high-availability"],
    type: "number",
    prompt:
      "A request needs a load balancer (99.99% available), then any one of two app servers (each 99% available, failing independently), then a database (99.9% available). What is the expected downtime per 30-day month (43,200 minutes)? Round to the nearest whole minute.",
    answer: 52,
    unit: "min",
    explanation:
      "App tier in parallel: 1 − 0.01² = 99.99%. Series: 0.9999 × 0.9999 × 0.999 ≈ 0.99880. Unavailability ≈ 0.0012 × 43,200 ≈ 51.8, so about 52 minutes. The database dominates, so it is the next thing to make redundant.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-replication-and-high-availability-pick-topology",
    lectures: [11],
    tags: ["replication-and-high-availability"],
    type: "mcq",
    prompt:
      "A payments service runs in one region with three availability zones. It must lose no acknowledged write when a node dies, writes must stay fast (single-digit ms added at most), and it needs relational transactions. Which replication setup fits?",
    answer: "Single-leader with one synchronous standby in another zone and asynchronous read replicas",
    options: [
      "Single-leader with one synchronous standby in another zone and asynchronous read replicas",
      "Single-leader with asynchronous replication to all replicas",
      "Multi-leader with one writable leader per zone and last-writer-wins conflict resolution",
      "Leaderless quorums with N = 3, W = 1, R = 1",
    ],
    explanation:
      "A sync standby one or two ms away gives RPO 0 with little added latency, and single-leader keeps transactions simple. Async alone loses the lag on failover, last-writer-wins silently drops writes, and W = 1 can lose a write that only one replica held.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-replication-and-high-availability-vanishing-comment",
    lectures: [11],
    tags: ["replication-and-high-availability"],
    type: "scenario",
    prompt:
      "Users report that right after posting a comment, the page reloads without it; a few seconds later it appears. Writes go to the Postgres primary, reads are spread across three async replicas, and replica lag metrics show 200 ms to 3 s during peak hours. No errors are logged.",
    fields: [
      {
        label: "Cause",
        options: [
          "Replication lag: the read after the write hits a replica that has not applied it yet",
          "The comment write failed and the client retried it a few seconds later",
          "The CDN cached the page before the comment was written",
        ],
        answer: "Replication lag: the read after the write hits a replica that has not applied it yet",
      },
      {
        label: "Best fix",
        options: [
          "Read-your-writes: route that user's reads to the primary for a short window after they write",
          "Make all three replicas synchronous so lag is zero",
          "Send every read to the primary",
        ],
        answer: "Read-your-writes: route that user's reads to the primary for a short window after they write",
      },
    ],
    explanation:
      "The symptom matches async lag, and only the writer needs to see the change immediately. Making every replica synchronous stalls writes on the slowest replica, and sending all reads to the primary throws away the replicas' read capacity.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-replication-and-high-availability-quorum-meaning",
    lectures: [11],
    tags: ["replication-and-high-availability"],
    type: "mcq",
    prompt:
      "In a leaderless store with N = 3, W = 2, R = 2, what does R + W > N actually guarantee?",
    answer: "Every read quorum shares at least one replica with every write quorum, so a read normally sees the latest acknowledged write",
    options: [
      "Every read quorum shares at least one replica with every write quorum, so a read normally sees the latest acknowledged write",
      "The store is linearizable, even with concurrent writes and sloppy quorums",
      "Writes succeed even when two of the three replicas are down",
      "All three replicas hold the latest value before a write is acknowledged",
    ],
    explanation:
      "Overlap is the guarantee; concurrency, partial failures and sloppy quorums still allow anomalies, so it is not linearizability. With W = 2, writes survive only one failure, and only two of three replicas must have the value at acknowledgement.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-replication-and-high-availability-failover-order",
    lectures: [11],
    tags: ["replication-and-high-availability"],
    type: "order",
    prompt:
      "The interviewer asks you to walk through a safe automatic failover for a single-leader database. Put the steps in order.",
    steps: [
      "Detect the primary as failed after missed heartbeats over a set timeout",
      "Have a quorum of coordinator nodes agree that the primary is gone",
      "Fence the old primary so it cannot accept writes",
      "Promote the replica with the highest applied log position",
      "Repoint clients and remaining replicas to the new primary",
    ],
    explanation:
      "Detection then quorum agreement avoids promoting on one node's view. Fencing before promotion prevents split brain, choosing the most up-to-date replica minimises lost writes, and only then do clients and replicas follow the new leader.",
    lessonAnchor: "under-the-hood",
  },
];
