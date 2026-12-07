import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-load-balancing-dead-server-requests",
    lectures: [8],
    tags: ["load-balancing"],
    type: "number",
    prompt:
      "A load balancer spreads 2,000 requests per second evenly across 10 servers using round robin. Active health checks run every 10 seconds and mark a server unhealthy after 3 consecutive failures. There are no passive checks. One server dies just after passing a check. Roughly how many requests are sent to the dead server before it is ejected? Whole number.",
    answer: 6000,
    unit: "requests",
    explanation:
      "Each server gets 2,000 / 10 = 200 rps. Detection takes 3 × 10 = 30 s. 200 × 30 = 6,000 failed requests, which is why passive checks (eject after a few 5xx or connect errors) matter.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "sd-load-balancing-l4-or-l7",
    lectures: [8],
    tags: ["load-balancing"],
    type: "mcq",
    prompt:
      "Your internal services talk gRPC. You need even load across pods, a 5% canary for a new version of one service, and routing by method path. Which balancer fits?",
    answer: "An L7 proxy or service mesh that understands HTTP/2 and balances each request",
    options: [
      "An L7 proxy or service mesh that understands HTTP/2 and balances each request",
      "An L4 network load balancer with least connections",
      "DNS round robin over all pod IPs with a short TTL",
      "An L4 load balancer with IP-hash stickiness",
    ],
    explanation:
      "gRPC multiplexes many requests on one long-lived HTTP/2 connection, so only a request-aware L7 balancer can spread them evenly, split 5% for a canary and route by path. L4 options and DNS decide per connection or per lookup.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-load-balancing-pool-ejected",
    lectures: [8],
    tags: ["load-balancing"],
    type: "scenario",
    prompt:
      "At 14:02 the primary database has a 20-second failover. At the same moment, the load balancer marks all 12 app servers unhealthy and returns 503 for every request, including cached pages and static assets that never touch the database. The app servers' CPU and memory were normal throughout.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The /healthz endpoint checks the database, so one database blip failed every server's health check at once",
          "The load balancer ran out of connections because the database was slow",
          "Round robin sent all traffic to one server, which crashed",
        ],
        answer: "The /healthz endpoint checks the database, so one database blip failed every server's health check at once",
      },
      {
        label: "Best next step",
        options: [
          "Make the LB health check a shallow per-instance check, and handle database outages with timeouts and degraded responses",
          "Lower the health check interval to 1 second so servers return to the pool faster",
          "Turn on sticky sessions so users stay on servers that were healthy",
        ],
        answer: "Make the LB health check a shallow per-instance check, and handle database outages with timeouts and degraded responses",
      },
    ],
    explanation:
      "A shared dependency in the health check makes every instance fail together, so the LB empties the pool. Faster checks still eject everyone during the blip, and stickiness does not change health decisions.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-load-balancing-slow-server",
    lectures: [8],
    tags: ["load-balancing"],
    type: "mcq",
    prompt:
      "Under round robin, one of ten servers becomes 10× slower and p99 latency for the whole service jumps. Why does switching to least outstanding requests help?",
    answer: "The slow server accumulates in-flight requests, so it looks busier and is chosen less often",
    options: [
      "The slow server accumulates in-flight requests, so it looks busier and is chosen less often",
      "Least outstanding requests health-checks servers more often and ejects the slow one",
      "Least outstanding requests always sends each client to the same server, which keeps caches warm",
      "Least outstanding requests caps every server at an equal number of requests per second",
    ],
    explanation:
      "Slow requests stay open longer, so the in-flight count rises on the slow server and new work flows to healthy ones. It does not eject servers, pin clients or enforce equal request rates; that equal rate is exactly what round robin does.",
    lessonAnchor: "example",
  },
  {
    id: "sd-load-balancing-sessions-follow-up",
    lectures: [8],
    tags: ["load-balancing"],
    type: "scenario",
    prompt:
      "The interviewer says: \"Your app keeps shopping carts in server memory, so you turned on sticky sessions. What happens when a server dies, and what would you do instead?\"",
    fields: [
      {
        label: "What happens on failure",
        options: [
          "Carts on that server are lost and its users are moved to other servers with empty sessions",
          "The load balancer copies the sessions to another server before ejecting it",
          "Users keep their carts because the sticky cookie stores the cart contents",
        ],
        answer: "Carts on that server are lost and its users are moved to other servers with empty sessions",
      },
      {
        label: "Better design",
        options: [
          "Keep servers stateless and store carts in Redis or the database, keyed by a session id",
          "Use IP-hash stickiness at L4 instead of cookies",
          "Add a second server per user that mirrors the first",
        ],
        answer: "Keep servers stateless and store carts in Redis or the database, keyed by a session id",
      },
    ],
    explanation:
      "The LB only routes; in-memory state dies with the server. Moving state to a shared store lets any server handle any request. IP hashing is still sticky and also suffers from NAT skew.",
    lessonAnchor: "likely-follow-ups",
  },
];
