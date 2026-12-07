import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-microservices-chain-downtime",
    lectures: [20],
    tags: ["microservices-gateways-and-discovery"],
    type: "number",
    prompt:
      "A checkout request synchronously needs 6 services, each independently available 99.95% of the time. Assuming failures are independent, how many minutes per 30-day month is checkout unavailable? Use 30 × 24 × 60 = 43,200 minutes and round to the nearest whole minute.",
    answer: 129,
    unit: "minutes",
    explanation:
      "Chain availability = 0.9995^6 ≈ 0.997004. Unavailability ≈ 0.002996 × 43,200 ≈ 129.4, so about 129 minutes, versus about 22 minutes for one service at 99.95%.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-microservices-small-team",
    lectures: [20],
    tags: ["microservices-gateways-and-discovery"],
    type: "mcq",
    prompt:
      "An 8-engineer startup has one product, one web client and one Postgres database. Traffic is growing but every part scales similarly, and there are no compliance boundaries. What architecture do you recommend?",
    options: [
      "A modular monolith with strict module boundaries, scaled horizontally behind a load balancer",
      "Ten microservices with a service mesh, so each can scale independently later",
      "Microservices that share the one Postgres database to avoid data duplication",
      "A monolith with no internal boundaries, since it can be rewritten later",
    ],
    answer: "A modular monolith with strict module boundaries, scaled horizontally behind a load balancer",
    explanation:
      "Nothing here justifies paying for network calls, eventual consistency and per-service operations. Module seams keep later extraction cheap, which a monolith without boundaries does not. Shared-database services are a distributed monolith.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "sd-microservices-grpc-imbalance",
    lectures: [20],
    tags: ["microservices-gateways-and-discovery"],
    type: "scenario",
    prompt:
      "The orders service calls pricing over gRPC through a normal Kubernetes ClusterIP Service. Pricing has 6 pods. Metrics show one pod at 90% CPU and the others near idle, and scaling pricing to 12 pods does not help.",
    fields: [
      {
        label: "Cause",
        options: [
          "kube-proxy balances connections, and each orders pod holds one long-lived HTTP/2 connection to a single pricing pod",
          "The readiness probe is failing on five of the six pricing pods",
          "CoreDNS caches the pricing Service name for too long",
        ],
        answer: "kube-proxy balances connections, and each orders pod holds one long-lived HTTP/2 connection to a single pricing pod",
      },
      {
        label: "Fix",
        options: [
          "Use a headless Service with gRPC client-side load balancing, or a mesh that balances per request",
          "Add more pricing pods until the load evens out",
          "Lower the DNS TTL on the ClusterIP Service to one second",
        ],
        answer: "Use a headless Service with gRPC client-side load balancing, or a mesh that balances per request",
      },
    ],
    explanation:
      "gRPC multiplexes requests over one connection, so connection-level balancing pins traffic. Failing readiness would show errors or removed endpoints, and a ClusterIP's DNS answer is a stable virtual IP, so TTLs are not the problem.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-microservices-gateway-vs-mesh",
    lectures: [20],
    tags: ["microservices-gateways-and-discovery"],
    type: "mcq",
    prompt: "Which statement correctly separates an API gateway from a service mesh?",
    options: [
      "The gateway applies policy to north-south traffic from outside clients; the mesh handles east-west calls between services",
      "A mesh replaces the need for a gateway because its sidecars can authenticate end users",
      "The gateway and the mesh are the same thing at different scales",
      "The mesh terminates public TLS and the gateway handles mTLS between services",
    ],
    answer: "The gateway applies policy to north-south traffic from outside clients; the mesh handles east-west calls between services",
    explanation:
      "Gateways handle consumers, keys, quotas and edge TLS; meshes handle service identity, mTLS, retries and per-hop telemetry inside the platform. They overlap a little (meshes ship ingress gateways), but they solve different problems.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "sd-microservices-gateway-scope",
    lectures: [20],
    tags: ["microservices-gateways-and-discovery"],
    type: "multiple",
    prompt:
      "An interviewer asks what you would put in the API gateway for a food-delivery platform. Select everything that belongs there.",
    options: [
      "TLS termination and JWT validation",
      "Per-API-key rate limits",
      "Request IDs and trace headers",
      "Choosing a discount based on the user's loyalty tier",
      "Composing the mobile home-screen payload from three services",
    ],
    answers: ["TLS termination and JWT validation", "Per-API-key rate limits", "Request IDs and trace headers"],
    explanation:
      "The gateway handles cross-cutting concerns. Discount rules are business logic for a service, and screen-specific composition belongs in a BFF owned by the client team, or the gateway turns into a shared monolith.",
    lessonAnchor: "under-the-hood",
  },
];
