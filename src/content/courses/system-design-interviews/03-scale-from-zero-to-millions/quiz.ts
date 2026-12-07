import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-scale-from-zero-replica-count",
    lectures: [3],
    tags: ["scale-from-zero-to-millions"],
    type: "number",
    prompt:
      "At peak your app serves 50,000 reads/s. A Redis cache in front of the database has an 80% hit rate. Each read replica handles 2,500 queries/s, and the primary takes no reads. How many read replicas do you need at minimum, before headroom? Answer as a whole number.",
    answer: 4,
    unit: "replicas",
    explanation:
      "Misses reach the database: 50,000 × (1 − 0.8) = 10,000 reads/s. 10,000 ÷ 2,500 = 4 replicas. In practice you add one or two more for failures, and raising the hit rate to 90% would halve the count.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-scale-from-zero-write-bottleneck",
    lectures: [3],
    tags: ["scale-from-zero-to-millions"],
    type: "mcq",
    prompt:
      "Your Postgres primary holds 40 TB and is saturated by 25,000 writes/s. You already run three read replicas and a cache, and the largest available instance is already in use. What is the right next step?",
    answer: "Shard the data by a key most queries include, such as user_id",
    options: [
      "Shard the data by a key most queries include, such as user_id",
      "Add five more read replicas to spread the load",
      "Raise the cache TTL so fewer requests reach the database",
      "Put a CDN in front of the API to absorb traffic",
    ],
    explanation:
      "Replicas, caches and CDNs reduce read load, but every write still goes through the one primary. Once vertical scaling is exhausted, splitting writes across independent shards is the fix.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-scale-from-zero-random-logouts",
    lectures: [3],
    tags: ["scale-from-zero-to-millions"],
    type: "scenario",
    prompt:
      "After moving from one app server to three behind a round-robin load balancer, users report being logged out at random, and the reports spike during every deploy and autoscaling event.",
    fields: [
      {
        label: "Likely cause",
        options: [
          "Sessions are stored in each app server's memory, so requests landing on another server find no session",
          "The load balancer's health checks are marking servers unhealthy",
          "Replication lag on the database is hiding the users table",
        ],
        answer: "Sessions are stored in each app server's memory, so requests landing on another server find no session",
      },
      {
        label: "Best fix",
        options: [
          "Move sessions to a shared store such as Redis, or use signed tokens, so any server can handle any request",
          "Switch the load balancer to sticky sessions permanently",
          "Go back to one larger app server",
        ],
        answer: "Move sessions to a shared store such as Redis, or use signed tokens, so any server can handle any request",
      },
    ],
    explanation:
      "Scale-out needs stateless servers. Sticky sessions skew load and still lose sessions when a server is replaced, and one big server gives up the redundancy you just gained.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-scale-from-zero-replica-lag",
    lectures: [3],
    tags: ["scale-from-zero-to-millions"],
    type: "mcq",
    prompt:
      "A user uploads a photo, is redirected to their profile, and the photo is missing. A refresh a second later shows it. Reads go to async read replicas. Which explanation and fix are correct?",
    answer: "The replica had not yet applied the write; route the user's reads to the primary for a short window after they write",
    options: [
      "The replica had not yet applied the write; route the user's reads to the primary for a short window after they write",
      "The cache served a stale entry; disable caching for all profile pages",
      "The write was lost and retried; make uploads idempotent",
      "The CDN cached the old profile; purge the CDN after every upload",
    ],
    explanation:
      "Asynchronous replicas lag the primary by milliseconds to seconds, so a read right after a write can miss it. Read-your-writes routing fixes what the user notices without sending all reads to the primary. The photo appearing on refresh rules out a lost write.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-scale-from-zero-order",
    lectures: [3],
    tags: ["scale-from-zero-to-millions"],
    type: "order",
    prompt:
      "An interviewer asks you to evolve a single-server web app for a read-heavy product. Order these additions as a growing system typically needs them.",
    steps: [
      "Move the database to its own server",
      "Stateless app servers behind a load balancer",
      "Read replicas with read-your-writes routing",
      "Shard the database by a chosen key",
      "Add a second region with geo-routing",
    ],
    explanation:
      "Each step fixes the bottleneck that appears next: shared resources on one box, then app capacity, then read load, then write throughput and size, then region-level availability and global latency. Sharding and multi-region are costly, so they come last.",
    lessonAnchor: "what-it-means",
  },
];
