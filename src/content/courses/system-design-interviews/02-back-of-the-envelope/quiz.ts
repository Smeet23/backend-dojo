import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-back-of-the-envelope-peak-write-qps",
    lectures: [2],
    tags: ["back-of-the-envelope"],
    type: "number",
    prompt:
      "A messaging app has 40M daily active users, and each sends 50 messages a day. Using the lesson's shortcut of 10^5 seconds per day and a peak factor of 3, what is the peak write QPS? Answer as a whole number.",
    answer: 60000,
    unit: "writes/s",
    explanation:
      "40M × 50 = 2B messages a day. 2B ÷ 10^5 = 20,000 writes/s on average, and × 3 = 60,000 writes/s at peak. That is beyond one relational primary, so the message store must be partitioned.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-back-of-the-envelope-blob-vs-db",
    lectures: [2],
    tags: ["back-of-the-envelope"],
    type: "mcq",
    prompt:
      "A photo app stores 10M uploads a day at 500 KB each for 5 years. Each photo also has about 1 KB of metadata. Where should the photo bytes live?",
    answer: "In object storage behind a CDN, with only the metadata and the object URL in a database",
    options: [
      "In object storage behind a CDN, with only the metadata and the object URL in a database",
      "In a sharded relational database as BYTEA or BLOB columns next to the metadata",
      "In a Redis cluster, so reads are served from memory",
      "On the local disks of the API servers, replicated with rsync",
    ],
    explanation:
      "5 TB a day becomes about 9 PB over five years, which is object-storage scale, while metadata is only about 10 GB a day. Putting blobs in a database or Redis wastes expensive storage and memory, and local disks break stateless scaling.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-back-of-the-envelope-bandwidth-bug",
    lectures: [2],
    tags: ["back-of-the-envelope"],
    type: "scenario",
    prompt:
      "A capacity plan says the origin must serve 2,000 concurrent video streams at 5 Mbps each, so it budgets 10 GB/s of egress and orders accordingly. Finance flags that the network bill is about 8× higher than expected.",
    fields: [
      {
        label: "What went wrong?",
        options: [
          "Mbps was treated as megabytes; 10,000 Mbps is 10 Gbps, about 1.25 GB/s",
          "The peak factor was left out, so the estimate is too low",
          "Replication factor 3 was applied to bandwidth",
        ],
        answer: "Mbps was treated as megabytes; 10,000 Mbps is 10 Gbps, about 1.25 GB/s",
      },
      {
        label: "Best next step",
        options: [
          "Redo the estimate with units on every line, dividing bits by 8 for bytes",
          "Add a cache in front of the database to reduce egress",
          "Switch from Mbps to requests per second in the plan",
        ],
        answer: "Redo the estimate with units on every line, dividing bits by 8 for bytes",
      },
    ],
    explanation:
      "Network rates are in bits per second and storage in bytes. 2,000 × 5 Mbps = 10 Gbps ≈ 1.25 GB/s, so a 10 GB/s budget is 8× too large.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-back-of-the-envelope-latency-ladder",
    lectures: [2],
    tags: ["back-of-the-envelope"],
    type: "mcq",
    prompt:
      "A page handler makes 10 sequential calls from a US data center to a service in Europe. The code in each call runs in about 1 ms. Roughly how long does the handler take, and why?",
    answer: "Around one second, because each cross-ocean round trip costs roughly 100 ms",
    options: [
      "Around one second, because each cross-ocean round trip costs roughly 100 ms",
      "Around 10 ms, because the code is the main cost and networks are fast",
      "Around 100 ms, because the connection is reused after the first call",
      "Around 5 ms, because a round trip is about 0.5 ms",
    ],
    explanation:
      "Connection reuse saves handshakes but not the propagation delay of each request and response. 0.5 ms is an in-data-center round trip; across an ocean it is 100 to 150 ms, so 10 sequential calls take over a second.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-back-of-the-envelope-what-follows",
    lectures: [2],
    tags: ["back-of-the-envelope"],
    type: "multiple",
    prompt:
      "Your estimate shows 300,000 reads/s and 3,000 writes/s at peak, about 2 TB of data, and a hot set of about 40 GB. Which design conclusions follow? Select all that apply.",
    answers: [
      "Put a cache in front of the database for the hot reads",
      "Writes at this rate do not by themselves force sharding",
      "Size the cache for the hot set, which fits a small Redis cluster",
    ],
    options: [
      "Put a cache in front of the database for the hot reads",
      "Writes at this rate do not by themselves force sharding",
      "Size the cache for the hot set, which fits a small Redis cluster",
      "Shard the database because 2 TB cannot fit on one node",
      "Use a CDN because the read QPS is high",
    ],
    explanation:
      "A 100:1 read-heavy load with a 40 GB hot set calls for caching, and 3,000 writes/s is within one well-tuned primary. 2 TB fits one modern node, and a CDN helps with static bytes near users, not with dynamic database reads.",
    lessonAnchor: "likely-follow-ups",
  },
];
