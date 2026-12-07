import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-key-value-store-node-count",
    lectures: [23],
    tags: ["design-key-value-store"],
    type: "number",
    prompt:
      "A key-value store holds 20 TB of raw data with a replication factor of 3. Each node has 4 TB of disk, and you fill disks to at most 50% to leave room for compaction. How many nodes do you need for storage alone? Give a whole number.",
    answer: 30,
    unit: "nodes",
    explanation:
      "20 TB × 3 = 60 TB of replicas. At 50% fill, each 4 TB node holds 2 TB, so 60 ÷ 2 = 30 nodes. Throughput can still demand more nodes than storage does.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-key-value-store-quorum-choice",
    lectures: [23],
    tags: ["design-key-value-store"],
    type: "mcq",
    prompt:
      "A table with N = 3 stores user profiles. Reads must see the latest acknowledged write, and both reads and writes must keep working when any one replica is down. Which setting fits?",
    options: ["W = 2, R = 2", "W = 3, R = 1", "W = 1, R = 3", "W = 1, R = 1"],
    answer: "W = 2, R = 2",
    explanation:
      "W = 2, R = 2 gives R + W = 4, which is greater than 3, so read and write sets overlap, and each side survives one failure. W = 3 blocks writes and R = 3 blocks reads when a replica is down, and W = 1, R = 1 can return stale data.",
    lessonAnchor: "replication-and-quorums",
  },
  {
    id: "sd-design-key-value-store-zombie-deletes",
    lectures: [23],
    tags: ["design-key-value-store"],
    type: "scenario",
    prompt:
      "Users report that items they deleted from their saved lists reappear days later. It started after the team cut the tombstone grace period from 10 days to 1 day to save disk. A node was down for 3 days last week, and the anti-entropy repair runs weekly.",
    fields: [
      {
        label: "Cause",
        options: [
          "Tombstones were purged before the node that missed the deletes was repaired, so repair copied the old values back",
          "Clock skew made last-write-wins prefer the older values",
          "Bloom filters returned false negatives, so reads missed the tombstones",
        ],
        answer:
          "Tombstones were purged before the node that missed the deletes was repaired, so repair copied the old values back",
      },
      {
        label: "Fix",
        options: [
          "Set the grace period longer than the repair interval and run repair after any long node outage",
          "Switch the table to W = 1, R = 1 so deletes are acknowledged faster",
          "Disable compaction so tombstones are never removed",
        ],
        answer: "Set the grace period longer than the repair interval and run repair after any long node outage",
      },
    ],
    explanation:
      "Once the tombstone is gone, the replica that missed the delete looks like it holds newer data, and anti-entropy spreads it again. The grace period must outlive the repair cycle. Bloom filters never give false negatives, and disabling compaction would fill the disks.",
    lessonAnchor: "failure-handling-and-the-storage-engine",
  },
  {
    id: "sd-design-key-value-store-lww-vs-vclock",
    lectures: [23],
    tags: ["design-key-value-store"],
    type: "mcq",
    prompt:
      "During a partition, two clients add different items to the same shopping cart through different replicas. What happens under last-write-wins compared with vector clocks?",
    options: [
      "LWW keeps one write and silently drops the other; vector clocks detect the writes as concurrent and return both for a merge",
      "LWW merges both writes because each carries a timestamp; vector clocks pick the write from the node with the highest ID",
      "Both keep both writes, because R + W greater than N guarantees no update is lost",
      "Both reject the second write until the partition heals",
    ],
    answer:
      "LWW keeps one write and silently drops the other; vector clocks detect the writes as concurrent and return both for a merge",
    explanation:
      "LWW compares timestamps and discards the loser, so one item disappears. Vector clocks see that neither version descends from the other and return both as siblings for the client to merge. Quorum overlap does not merge concurrent writes, and an AP store accepts writes during a partition.",
    lessonAnchor: "conflicts-last-write-wins-or-vector-clocks",
  },
  {
    id: "sd-design-key-value-store-strong-table",
    lectures: [23],
    tags: ["design-key-value-store"],
    type: "multiple",
    prompt:
      "The interviewer says: \"One table stores coupon redemptions. A coupon must never be redeemed twice, but the rest of the store should stay highly available.\" Which changes make sense for that one table? Select all that apply.",
    options: [
      "Turn off sloppy quorums for the table so reads and writes use only the key's home replicas",
      "Use quorum reads and writes with R + W greater than N",
      "Redeem with a per-key compare-and-set through a lightweight (Paxos-based) transaction",
      "Raise the number of vnodes per node so the coupon keys spread more evenly",
      "Resolve conflicting redemptions with last-write-wins and tight NTP sync",
    ],
    answers: [
      "Turn off sloppy quorums for the table so reads and writes use only the key's home replicas",
      "Use quorum reads and writes with R + W greater than N",
      "Redeem with a per-key compare-and-set through a lightweight (Paxos-based) transaction",
    ],
    explanation:
      "Strict quorums keep read and write sets overlapping, and a consensus-based compare-and-set stops two concurrent redemptions from both succeeding. Vnodes balance load but don't affect consistency, and last-write-wins would accept both redemptions and keep one silently.",
    lessonAnchor: "likely-follow-ups",
  },
];
