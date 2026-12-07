import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-real-time-delivery-connection-servers",
    lectures: [13],
    tags: ["real-time-delivery"],
    type: "number",
    prompt:
      "At peak, 6,000,000 clients hold a WebSocket open. Load tests show one connection server can hold 150,000 connections, and you plan to run each at 50% of that so a failed server's clients can reconnect elsewhere. How many connection servers do you need? Answer as a whole number.",
    answer: 80,
    unit: "servers",
    explanation:
      "Usable capacity per server is 150,000 × 0.5 = 75,000 connections. 6,000,000 ÷ 75,000 = 80 servers. The tier is sized by concurrent connections, not requests per second.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-real-time-delivery-pick-transport",
    lectures: [13],
    tags: ["real-time-delivery"],
    type: "mcq",
    prompt:
      "A food-delivery app shows customers their order status and the rider's location, updated every few seconds. Customers never send data on this screen. The team wants push with automatic reconnect and as little custom protocol code as possible. Which transport fits best?",
    answer: "Server-Sent Events over HTTP/2, with event IDs so the client resumes via Last-Event-ID",
    options: [
      "Server-Sent Events over HTTP/2, with event IDs so the client resumes via Last-Event-ID",
      "WebSockets, with a custom heartbeat and resume protocol",
      "Short polling every 500 ms",
      "Long polling with a 30-second timeout",
    ],
    explanation:
      "Traffic is one-way, and SSE gives server push, built-in reconnect and resume over plain HTTP. WebSockets work but add a stateful two-way protocol the screen does not need. Polling at 500 ms multiplies empty requests, and long polling pays a full HTTP round trip per update.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-real-time-delivery-deploy-loss",
    lectures: [13],
    tags: ["real-time-delivery"],
    type: "scenario",
    prompt:
      "Users of a chat app report that messages sent during a deploy never appear until they refresh. Connection servers deliver messages through Redis Pub/Sub. Logs show each server restarts in about 8 seconds, and clients reconnect fine.",
    fields: [
      {
        label: "Cause",
        options: [
          "Redis Pub/Sub is fire-and-forget, so messages published while a server was not subscribed were dropped and never replayed",
          "The load balancer's sticky sessions sent reconnecting clients to the wrong server",
          "TCP reordered the frames, so the client discarded them as duplicates",
        ],
        answer: "Redis Pub/Sub is fire-and-forget, so messages published while a server was not subscribed were dropped and never replayed",
      },
      {
        label: "Fix",
        options: [
          "Persist each message with a per-conversation sequence number and have the client request everything after its last sequence on reconnect",
          "Increase the Redis Pub/Sub buffer size so it holds messages during restarts",
          "Turn on sticky sessions so clients return to the same server after the deploy",
        ],
        answer: "Persist each message with a per-conversation sequence number and have the client request everything after its last sequence on reconnect",
      },
    ],
    explanation:
      "Pub/Sub delivers only to subscribers present at publish time, which is at-most-once. Durable storage plus sequence-based catch-up makes delivery survive disconnects. Pub/Sub has no replay buffer to enlarge, and stickiness does not recover messages sent while nobody listened.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-real-time-delivery-cross-server",
    lectures: [13],
    tags: ["real-time-delivery"],
    type: "mcq",
    prompt:
      "User A's WebSocket is on connection server 3 and user B's is on server 9. A sends B a direct message. Which explanation of how it reaches B is correct?",
    answer: "Server 3 persists the message, then routes it to server 9 using a user-to-server registry or B's pub/sub topic, and server 9 writes it to B's socket",
    options: [
      "Server 3 persists the message, then routes it to server 9 using a user-to-server registry or B's pub/sub topic, and server 9 writes it to B's socket",
      "Sticky sessions on the load balancer let server 3 write directly to B's connection",
      "The load balancer copies every WebSocket frame to all connection servers, and server 9 picks out B's",
      "Server 3 opens a new WebSocket from itself to B's phone",
    ],
    explanation:
      "A socket lives in one process, so servers need a routing layer between them: a session registry or topic subscription. Stickiness keeps one client on one server but gives no path between servers. Load balancers do not broadcast frames, and servers cannot open connections to phones behind NAT.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-real-time-delivery-reconnect-storm",
    lectures: [13],
    tags: ["real-time-delivery"],
    type: "multiple",
    prompt:
      "Interviewer: \"A connection server holding 100,000 sockets crashes, and the reconnect wave overloads your database. What do you change?\" Select all that help.",
    answers: [
      "Exponential backoff with random jitter on client reconnects",
      "Serve the bootstrap state a reconnecting client needs from a cache instead of the database",
      "Drain servers gradually on deploys instead of closing all sockets at once",
    ],
    options: [
      "Exponential backoff with random jitter on client reconnects",
      "Serve the bootstrap state a reconnecting client needs from a cache instead of the database",
      "Drain servers gradually on deploys instead of closing all sockets at once",
      "Have every client retry immediately so reconnects finish faster",
      "Shorten the heartbeat interval to 1 second so dead servers are noticed sooner",
    ],
    explanation:
      "Jitter spreads reconnects over time, cheap bootstrap moves load off the database, and gradual draining avoids self-inflicted storms. Immediate retries create exactly the spike that caused the outage, and faster heartbeats add load without reducing the reconnect burst.",
    lessonAnchor: "under-the-hood",
  },
];
