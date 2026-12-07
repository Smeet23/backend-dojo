import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-uber-ping-rate",
    lectures: [28],
    tags: ["design-uber"],
    type: "number",
    prompt:
      "At peak, 1.2 million drivers are online, and each sends a location ping every 3 seconds. How many location writes per second must the system absorb? Give a whole number.",
    answer: 400000,
    unit: "writes/s",
    explanation:
      "1,200,000 ÷ 3 = 400,000 writes per second. At about 40 bytes per ping, the latest positions take only about 48 MB, so you shard for write throughput, not size.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-uber-index-choice",
    lectures: [28],
    tags: ["design-uber"],
    type: "mcq",
    prompt:
      "You need to store live positions for 2 million drivers updating every 4 seconds and answer 'available drivers within 2 km' in under 50 ms. Which store and index fit best?",
    options: [
      "An in-memory geo or cell index in Redis, sharded by city, with a TTL on each driver record",
      "A Postgres table with a PostGIS GiST index, updated on every ping",
      "A quadtree rebuilt every few minutes from a nightly snapshot of driver locations",
      "Elasticsearch with a geo_point field, refreshed on each update",
    ],
    answer: "An in-memory geo or cell index in Redis, sharded by city, with a TTL on each driver record",
    explanation:
      "The data is tiny, ephemeral and rewritten 500,000 times a second, which suits an in-memory store with expiry. PostGIS and Elasticsearch give rich queries but struggle with that write rate. A periodically rebuilt quadtree is too stale for moving drivers.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-uber-phantom-drivers",
    lectures: [28],
    tags: ["design-uber"],
    type: "scenario",
    prompt:
      "In one city, the share of driver offers that time out with no response jumped from 4% to 30% after a mobile release. The location index shows those drivers as available, but their last ping was 10–40 minutes ago. Driver records have no expiry.",
    fields: [
      {
        label: "Cause",
        options: [
          "Drivers whose apps stopped pinging stay in the index as available because nothing removes stale records",
          "The matching batch window is too long, so riders cancel before drivers see the offer",
          "Redis evicted the offer messages under memory pressure",
        ],
        answer: "Drivers whose apps stopped pinging stay in the index as available because nothing removes stale records",
      },
      {
        label: "Fix",
        options: [
          "Set a TTL of about 30 seconds on each driver's location record so missing heartbeats remove them from search",
          "Increase the offer timeout from 15 to 60 seconds so drivers have longer to respond",
          "Move driver locations into Postgres for durability",
        ],
        answer:
          "Set a TTL of about 30 seconds on each driver's location record so missing heartbeats remove them from search",
      },
    ],
    explanation:
      "A last ping that old means the app is gone, yet the record never expired. A TTL turns a missed heartbeat into 'unavailable' without any cleanup job. A longer offer timeout only makes riders wait longer for drivers who will never answer.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-uber-lease",
    lectures: [28],
    tags: ["design-uber"],
    type: "mcq",
    prompt:
      "Matching reserves a driver with SET driver:101:lock ride:77 NX EX 15 before sending an offer. Why does the accept step still need a conditional update on the ride row?",
    options: [
      "The lock is a lease: a worker paused past 15 seconds may still act, so the final write must check that the ride is still offered to that driver",
      "SET NX is not atomic in Redis, so two workers can both succeed at the same instant",
      "The conditional update is only for audit logging and does not affect correctness",
      "Redis locks are released when the client disconnects, so the lock may vanish immediately",
    ],
    answer:
      "The lock is a lease: a worker paused past 15 seconds may still act, so the final write must check that the ride is still offered to that driver",
    explanation:
      "SET NX is atomic, so only one worker gets the lease. But expiry is time-based, and a GC pause or slow network can outlive it. Checking state in the same write that commits the assignment rejects the stale worker.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-uber-kring",
    lectures: [28],
    tags: ["design-uber"],
    type: "multiple",
    prompt:
      "An interviewer asks how you find candidate drivers for a pickup using an H3 cell index. Which statements belong in a correct answer? Select all that apply.",
    options: [
      "Start with the pickup cell, then widen to rings of neighbours (7 cells at k = 1, 19 at k = 2) until there are enough available drivers",
      "Rank the candidates by estimated time of arrival over the road network, not by straight-line distance",
      "Stop widening at a maximum radius and tell the rider no drivers are available",
      "Search only the rider's own cell, because hexagons have no boundary effects",
      "Query every cell in the city and sort all drivers by distance for accuracy",
    ],
    answers: [
      "Start with the pickup cell, then widen to rings of neighbours (7 cells at k = 1, 19 at k = 2) until there are enough available drivers",
      "Rank the candidates by estimated time of arrival over the road network, not by straight-line distance",
      "Stop widening at a maximum radius and tell the rider no drivers are available",
    ],
    explanation:
      "Ring search keeps lookups small and bounded, and ETA reflects real pickup time. Every grid has boundaries, so a driver just across one would be missed by a single-cell search. Scanning the whole city defeats the index.",
    lessonAnchor: "deep-dives",
  },
];
