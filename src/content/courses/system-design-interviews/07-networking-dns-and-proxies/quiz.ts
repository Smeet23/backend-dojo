import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-networking-dns-and-proxies-failover-window",
    lectures: [7],
    tags: ["networking-dns-and-proxies"],
    type: "number",
    prompt:
      "Your managed DNS health-checks the primary region every 10 seconds and marks it unhealthy after 3 consecutive failures. It then returns the standby region's IP. The record's TTL is 60 seconds. Ignoring clients that cache past the TTL, what is the worst-case time, in seconds, from the primary dying until every well-behaved client has the standby's IP? Whole number.",
    answer: 90,
    unit: "s",
    explanation:
      "Detection takes up to 3 × 10 = 30 s. A resolver that cached the old answer just before the switch keeps it for the full 60 s TTL. 30 + 60 = 90 s, and real clients that ignore the TTL add a longer tail.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-networking-dns-and-proxies-regional-failover",
    lectures: [7],
    tags: ["networking-dns-and-proxies"],
    type: "mcq",
    prompt:
      "A global API runs in two regions. Product wants traffic to leave a failed region within about 10 seconds, and users should reach the nearest healthy region. Which front door fits best?",
    answer: "An anycast edge (CDN or global load balancer) that routes to the nearest healthy region",
    options: [
      "An anycast edge (CDN or global load balancer) that routes to the nearest healthy region",
      "Geo DNS with health-checked failover and a 300-second TTL",
      "Round-robin DNS returning both regions' IPs",
      "One reverse proxy in the larger region that forwards to the other region on failure",
    ],
    explanation:
      "Anycast rerouting happens in routing, not in client caches, so it can move traffic in seconds. Geo DNS with a 300 s TTL needs minutes, round-robin DNS has no health awareness, and a single proxy in one region fails with that region.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-networking-dns-and-proxies-stream-504",
    lectures: [7],
    tags: ["networking-dns-and-proxies"],
    type: "scenario",
    prompt:
      "Your LLM chat endpoint streams tokens with server-sent events through Nginx. Locally, tokens appear one by one. In production, short answers arrive all at once at the end, and answers longer than a minute fail with 504 Gateway Timeout at almost exactly 60 seconds.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Nginx buffers the proxied response and its 60-second read timeout fires on long streams",
          "The model provider rate-limits long responses after 60 seconds",
          "DNS TTL expiry forces the client to reconnect every 60 seconds",
        ],
        answer: "Nginx buffers the proxied response and its 60-second read timeout fires on long streams",
      },
      {
        label: "Best next step",
        options: [
          "Turn off proxy buffering for the streaming route, raise its read timeout and send periodic heartbeats",
          "Switch the endpoint from SSE to plain JSON responses so buffering no longer matters",
          "Lower the DNS TTL so clients reconnect faster after the timeout",
        ],
        answer: "Turn off proxy buffering for the streaming route, raise its read timeout and send periodic heartbeats",
      },
    ],
    explanation:
      "Nginx buffers proxied responses by default and its proxy_read_timeout defaults to 60 s, which explains both symptoms. Dropping streaming hurts time to first token, and DNS plays no part once the connection is open.",
    lessonAnchor: "example",
  },
  {
    id: "sd-networking-dns-and-proxies-propagation",
    lectures: [7],
    tags: ["networking-dns-and-proxies"],
    type: "mcq",
    prompt:
      "You change an A record from the old IP to the new IP. An hour later, some users still reach the old server. Which explanation is correct?",
    answer: "Resolvers, runtimes or pooled connections still hold the old answer, some of them past its TTL",
    options: [
      "Resolvers, runtimes or pooled connections still hold the old answer, some of them past its TTL",
      "The authoritative servers are still copying the new record to each other and to the root servers",
      "The root and TLD servers cache your A record and refresh it once a day",
      "The registrar pushes record changes to ISPs in scheduled batches",
    ],
    explanation:
      "The new record is live on your authoritative servers at once. The delay is caches holding the old answer, plus clients that never re-resolve. Root and TLD servers only hold delegation (NS) records, not your A record.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-networking-dns-and-proxies-edge-duties",
    lectures: [7],
    tags: ["networking-dns-and-proxies"],
    type: "multiple",
    prompt:
      "An interviewer asks which jobs belong on the reverse proxy in front of your services rather than in each service. Select all that fit.",
    answers: [
      "TLS termination and certificate renewal",
      "WAF rules and per-IP rate limits",
      "Routing by host and path to private backends",
    ],
    options: [
      "TLS termination and certificate renewal",
      "WAF rules and per-IP rate limits",
      "Routing by host and path to private backends",
      "Checking that a user may edit a specific document",
      "Hiding employees' IP addresses from the websites they browse",
    ],
    explanation:
      "Cross-cutting edge concerns (TLS, WAF, rate limits, routing) live on the reverse proxy. Object-level authorization needs domain data, so it stays in the service. Hiding users from websites is a forward proxy's job.",
    lessonAnchor: "under-the-hood",
  },
];
