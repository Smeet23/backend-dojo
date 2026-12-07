import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-streaming-llm-responses-total-time",
    lectures: [1],
    tags: ["streaming-llm-responses"],
    type: "number",
    prompt:
      "A chat request has a time to first token of 0.5 s. After the first token, the remaining 690 output tokens stream at a steady 60 tokens per second. How many seconds after the request does the last token arrive? Give a whole number.",
    answer: 12,
    unit: "s",
    explanation:
      "Total ≈ TTFT + remaining tokens ÷ decode rate = 0.5 + 690 ÷ 60 = 0.5 + 11.5 = 12 s. A non-streaming client waits all 12 s; a streaming client sees text after 0.5 s.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-streaming-llm-responses-transport-choice",
    lectures: [1],
    tags: ["streaming-llm-responses"],
    type: "mcq",
    prompt:
      "You are building a text chat assistant for enterprise users, many behind corporate proxies. The server streams tokens to the browser, the user sends a new message only after reading, and requests must carry a bearer token in the Authorization header. Which transport do you choose?",
    answer: "SSE on a fetch POST whose response body the client reads as a stream",
    options: [
      "SSE on a fetch POST whose response body the client reads as a stream",
      "A WebSocket per user, with tokens and new messages on the same socket",
      "The browser EventSource API on a GET request carrying the bearer token",
      "Short polling a message endpoint every 500 ms until the reply is complete",
    ],
    explanation:
      "Traffic is one-way during a reply, so SSE fits and keeps normal HTTP auth, logging and proxy behavior. EventSource cannot set an Authorization header or send a POST body. WebSockets add stateful duplex connections that this use case does not need, and polling adds latency and load.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-streaming-llm-responses-buffered-proxy",
    lectures: [1],
    tags: ["streaming-llm-responses"],
    type: "scenario",
    prompt:
      "Locally, your FastAPI chat endpoint streams tokens smoothly. In staging, behind nginx, users see nothing for about 9 s and then the full answer at once. Server logs show the app wrote the first SSE event 400 ms after the request.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "nginx is buffering the upstream response before forwarding it",
          "The model's time to first token is 9 s in staging",
          "The browser waits for Content-Length before rendering a response",
        ],
        answer: "nginx is buffering the upstream response before forwarding it",
      },
      {
        label: "Next step",
        options: [
          "Disable buffering for the route (proxy_buffering off or X-Accel-Buffering: no) and confirm with curl -N",
          "Switch the endpoint to WebSockets so nginx stops touching it",
          "Lower max_tokens so the full answer arrives sooner",
        ],
        answer: "Disable buffering for the route (proxy_buffering off or X-Accel-Buffering: no) and confirm with curl -N",
      },
    ],
    explanation:
      "The app emitted its first event at 400 ms, so the delay is between app and browser. nginx buffers upstream responses by default. Turning that off for the streaming route fixes it, and curl -N shows whether bytes arrive incrementally.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-streaming-llm-responses-disconnect",
    lectures: [1],
    tags: ["streaming-llm-responses"],
    type: "mcq",
    prompt:
      "Your server proxies a streamed completion from a hosted LLM API to a browser. Halfway through, the user closes the tab. What happens to the upstream generation?",
    answer: "It continues and is billed unless your handler detects the disconnect and closes its own upstream request",
    options: [
      "It continues and is billed unless your handler detects the disconnect and closes its own upstream request",
      "It stops automatically, because the browser's closed TCP connection propagates through to the provider",
      "It stops automatically, because SSE sends a cancel event to the origin when the client goes away",
      "It pauses, and the provider resumes it when the browser reconnects with Last-Event-ID",
    ],
    explanation:
      "The browser's connection ends at your server; the provider sees a separate connection that your server owns. You must handle the disconnect and close the upstream stream. Last-Event-ID resumption only works if you built a buffer that keeps events.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-streaming-llm-responses-resumable-order",
    lectures: [1],
    tags: ["streaming-llm-responses"],
    type: "order",
    prompt:
      "An interviewer asks: \"Mobile users lose the answer when their network switches. Make the stream resumable.\" Put the steps of the design in order.",
    steps: [
      "The POST creates the message and starts generation in a background worker",
      "The worker appends each event with a sequence number to a Redis Stream keyed by message id",
      "The SSE handler reads from that buffer and sends each event with id set to its sequence number",
      "After a drop, the client reconnects with Last-Event-ID and the handler replays later events, then tails live ones",
      "On completion the final message is written to Postgres and the buffer expires by TTL",
    ],
    explanation:
      "Generation must be decoupled from the connection before events can be numbered and buffered. Only then can a reconnect replay from a cursor. Persisting the final message and expiring the buffer closes the loop.",
    lessonAnchor: "under-the-hood",
  },
];
