import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-vector-databases-memory-estimate",
    lectures: [4],
    tags: ["vector-databases"],
    type: "number",
    prompt:
      "Estimate the RAM for one replica of an HNSW index over 20 million 768-dim float32 vectors with M = 16. Count raw vectors (N × d × 4 bytes) plus layer-0 links (N × 2M × 4 bytes) and ignore metadata. Use 1 GB = 10^9 bytes and round to the nearest whole GB.",
    answer: 64,
    unit: "GB",
    explanation:
      "Raw: 20,000,000 × 768 × 4 = 61.44 GB. Links: 20,000,000 × 32 × 4 = 2.56 GB. Total 64.00 GB.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-vector-databases-tenancy-choice",
    lectures: [4],
    tags: ["vector-databases"],
    type: "mcq",
    prompt:
      "A B2B product has 20,000 tenants. Most have under 5,000 vectors. Every query must stay inside one tenant, and the team cannot run per-tenant infrastructure. Which layout fits best?",
    options: [
      "One collection with a namespace or partition per tenant, so every query is scoped to that tenant server-side",
      "A separate collection per tenant, each with its own HNSW index",
      "One shared collection with no tenant field, relying on similarity to keep tenants apart",
      "A separate database cluster for each of the largest 100 tenants and one shared unfiltered index for the rest",
    ],
    answer: "One collection with a namespace or partition per tenant, so every query is scoped to that tenant server-side",
    explanation:
      "Namespaces give server-enforced isolation without 20,000 separate indexes, whose fixed overhead adds up for tiny tenants. Similarity never enforces access control.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-vector-databases-after-bulk-delete",
    lectures: [4],
    tags: ["vector-databases"],
    type: "scenario",
    prompt:
      "You deleted 40% of a 12M-vector collection after retiring an old product line. Disk and memory usage did not go down, and p99 query latency rose from 40 ms to 65 ms. Deleted documents no longer appear in results.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Deletes were recorded as tombstones; the dead records still occupy the index and are walked during search until compaction",
          "The delete silently failed, and the records are still being returned",
          "Deleting vectors forces every query to fall back to exact search",
        ],
        answer:
          "Deletes were recorded as tombstones; the dead records still occupy the index and are walked during search until compaction",
      },
      {
        label: "Next step",
        options: [
          "Run compaction or rebuild the index, and schedule it after large deletes",
          "Re-send the delete requests for the same IDs",
          "Add a replica so the extra latency is spread across more nodes",
        ],
        answer: "Run compaction or rebuild the index, and schedule it after large deletes",
      },
    ],
    explanation:
      "Tombstones hide records from results but leave them in segments and graphs. Compaction rewrites the index without them; replicas copy the same bloated index.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-vector-databases-index-facts",
    lectures: [4],
    tags: ["vector-databases"],
    type: "multiple",
    prompt: "Which statements about vector indexes are correct?",
    options: [
      "IVF searches only the nprobe clusters nearest the query, so raising nprobe raises recall and latency",
      "int8 scalar quantization stores vectors 4× smaller than float32",
      "Adding replicas lets a cluster hold more vectors than a single node can",
      "An HNSW index returns the exact top k as long as ef_search is at least k",
      "A flat index compares the query with every vector and is exact",
    ],
    answers: [
      "IVF searches only the nprobe clusters nearest the query, so raising nprobe raises recall and latency",
      "int8 scalar quantization stores vectors 4× smaller than float32",
      "A flat index compares the query with every vector and is exact",
    ],
    explanation:
      "Replicas copy data, so capacity grows only by sharding. HNSW is approximate at any ef_search; a larger value raises recall but does not guarantee the exact result.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-vector-databases-shard-or-replicate",
    lectures: [4],
    tags: ["vector-databases"],
    type: "scenario",
    prompt:
      "Your index needs about 200 GB of RAM, while nodes have 64 GB usable. Traffic is also expected to triple. An interviewer asks how you would lay out the cluster.",
    fields: [
      {
        label: "To fit the data",
        options: [
          "Shard across at least 4 nodes by ID hash, with scatter-gather queries merging each shard's top k",
          "Replicate the full index onto 4 nodes",
          "Lower ef_search so each node needs less memory",
        ],
        answer: "Shard across at least 4 nodes by ID hash, with scatter-gather queries merging each shard's top k",
      },
      {
        label: "To handle triple the traffic",
        options: [
          "Add replicas of each shard so more nodes serve reads",
          "Add more shards, since every extra shard reduces per-query work",
          "Increase M so each query visits fewer nodes",
        ],
        answer: "Add replicas of each shard so more nodes serve reads",
      },
    ],
    explanation:
      "Sharding splits data, so it solves capacity; every query still touches every shard. Replication copies shards, so it adds read throughput and failover.",
    lessonAnchor: "likely-follow-ups",
  },
];
