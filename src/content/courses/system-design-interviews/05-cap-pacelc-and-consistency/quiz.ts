import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-cap-pacelc-min-read-quorum",
    lectures: [5],
    tags: ["cap-pacelc-and-consistency"],
    type: "number",
    prompt:
      "A leaderless store keeps N = 5 replicas per key. To make writes fast you set W = 2. What is the smallest read quorum R that guarantees every read overlaps the latest acknowledged write? Answer as a whole number.",
    answer: 4,
    unit: "replicas",
    explanation:
      "Overlap needs R + W > N, so R > 5 − 2 = 3, giving R = 4. Cheap writes push the cost onto reads: each read must now contact four of five replicas.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-cap-pacelc-per-feature",
    lectures: [5],
    tags: ["cap-pacelc-and-consistency"],
    type: "mcq",
    prompt:
      "An e-commerce site replicates data across two regions. The interviewer asks how the shopping cart and the stock reservation at checkout should behave during an inter-region partition. Which answer is strongest?",
    answer: "Cart AP with a merge on heal; stock reservation CP with a majority quorum, refusing on the minority side",
    options: [
      "Cart AP with a merge on heal; stock reservation CP with a majority quorum, refusing on the minority side",
      "Both CP, because the business cannot tolerate any inconsistency",
      "Both AP with last-writer-wins, because availability drives revenue",
      "Cart CP and stock AP, because carts are user-facing and stock is internal",
    ],
    explanation:
      "A stale or merged cart costs little, while overselling stock costs money and trust. All-CP makes carts fail during partitions for no benefit, and LWW on stock would silently oversell.",
    lessonAnchor: "example",
  },
  {
    id: "sd-cap-pacelc-slow-writes",
    lectures: [5],
    tags: ["cap-pacelc-and-consistency"],
    type: "scenario",
    prompt:
      "After moving the orders table to a database configured for strongly consistent writes across us-east and eu-west, median write latency jumped from 3 ms to about 80 ms. There is no partition, no errors and CPU is low. Read latency from local replicas is unchanged.",
    fields: [
      {
        label: "Cause",
        options: [
          "Each write now waits for a cross-region quorum acknowledgment, adding the inter-region round trip",
          "The database is under-provisioned and queuing writes",
          "A network partition is forcing retries on every write",
        ],
        answer: "Each write now waits for a cross-region quorum acknowledgment, adding the inter-region round trip",
      },
      {
        label: "Next step",
        options: [
          "Keep strong writes inside one region (local quorum) and replicate to the other region asynchronously, unless cross-region strong consistency is truly required",
          "Double the instance size to cut write latency",
          "Switch every read to strong consistency so reads and writes match",
        ],
        answer:
          "Keep strong writes inside one region (local quorum) and replicate to the other region asynchronously, unless cross-region strong consistency is truly required",
      },
    ],
    explanation:
      "This is PACELC's else branch: with no partition, consistency still costs coordination latency. Bigger machines do not shorten the speed of light, and strong reads would add the same cost to reads.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-cap-pacelc-misconceptions",
    lectures: [5],
    tags: ["cap-pacelc-and-consistency"],
    type: "mcq",
    prompt: "Which statement about CAP is correct?",
    answer: "When there is no partition, a replicated system can be both consistent and available, though consistency still costs latency",
    options: [
      "When there is no partition, a replicated system can be both consistent and available, though consistency still costs latency",
      "A distributed database can choose to be CA by giving up partition tolerance",
      "The C in CAP is the same as the C in ACID: constraints hold after each transaction",
      "Availability in CAP means the cluster meets a 99.9% uptime target",
    ],
    explanation:
      "CAP only constrains behaviour during a partition; PACELC adds the latency cost otherwise. Partitions cannot be opted out of, CAP's C is linearizability rather than ACID's constraint consistency, and CAP availability means every non-failing node answers.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "sd-cap-pacelc-session-guarantee",
    lectures: [5],
    tags: ["cap-pacelc-and-consistency"],
    type: "mcq",
    prompt:
      "Interviewer follow-up: \"Users edit their bio and sometimes see the old one on refresh. Other users seeing the change a few seconds late is fine. What do you change?\" Reads go to async replicas.",
    answer: "Add read-your-writes: route a user's reads of their own profile to the leader for a short window after they write",
    options: [
      "Add read-your-writes: route a user's reads of their own profile to the leader for a short window after they write",
      "Make all profile reads linearizable by reading from a majority quorum",
      "Switch replication to synchronous for every replica",
      "Lower the cache TTL on profiles to one second",
    ],
    explanation:
      "Only the editor needs to see the change immediately, so a session guarantee fixes it at a fraction of the cost. Global strong reads and synchronous replication pay coordination latency on every request, and a shorter TTL does not address replica lag.",
    lessonAnchor: "under-the-hood",
  },
];
