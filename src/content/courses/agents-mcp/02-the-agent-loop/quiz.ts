import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-the-agent-loop-runaway-tokens",
    lectures: [2],
    tags: ["the-agent-loop"],
    type: "number",
    prompt:
      "A runaway agent makes 25 model calls before its step limit trips. The fixed prefix (system prompt plus tool schemas) is 4,000 tokens, and each step adds 600 tokens of tool call and result to the history. Using total input ≈ n·P + s·n(n − 1)/2, how many input tokens did the run consume? Answer in thousands of tokens, as a whole number.",
    answer: 280,
    unit: "K tokens",
    explanation:
      "n·P = 25 × 4,000 = 100,000. s·n(n − 1)/2 = 600 × 25 × 24 / 2 = 180,000. Total 280,000 tokens, so 280 thousand. The history term dominates, which is why long loops get expensive fast even with a cached prefix.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-the-agent-loop-limit-exit",
    lectures: [2],
    tags: ["the-agent-loop"],
    type: "mcq",
    prompt:
      "Your customer-facing research agent occasionally hits its 12-step limit on hard questions. Product wants users to get something useful, and on-call wants limit hits to be visible in metrics. What should the loop do when the limit trips?",
    answer: "Make one final call with tools disabled asking for a summary of findings and gaps, and return it with a status of \"limit\"",
    options: [
      "Make one final call with tools disabled asking for a summary of findings and gaps, and return it with a status of \"limit\"",
      "Return the last assistant text as the answer with a status of \"done\"",
      "Raise the step limit to 50 so hard questions can finish",
      "Raise an exception so the API returns a 500 and the client retries the whole task",
    ],
    explanation:
      "A wrap-up call gives the user a partial answer, and a distinct status makes limit hits countable. Returning the last text as done hides the problem. Raising the limit only moves it and multiplies cost. A 500 plus retry repeats the expensive run and gives the user nothing.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "agents-the-agent-loop-empty-search",
    lectures: [2],
    tags: ["the-agent-loop"],
    type: "scenario",
    prompt:
      "One agent session costs 30x the median. Its trace shows search_docs called 40 times with identical arguments, each returning []. Application logs show search_docs raised a connection error on every call, and the tool wrapper catches all exceptions and returns an empty list.",
    fields: [
      {
        label: "Cause",
        options: [
          "The wrapper hides the failure as an empty result, so the model sees 'no matches' and keeps retrying the same call",
          "The model's temperature is too high, so it ignores the tool results",
          "The search index is missing the documents, so the model is right to keep searching",
        ],
        answer: "The wrapper hides the failure as an empty result, so the model sees 'no matches' and keeps retrying the same call",
      },
      {
        label: "Best fix",
        options: [
          "Return an is_error tool result saying the search service is unavailable, and add repeat detection on identical name-and-argument calls",
          "Lower the step limit to 5 so the loop ends sooner",
          "Retry the search inside the wrapper 40 times before returning to the model",
        ],
        answer: "Return an is_error tool result saying the search service is unavailable, and add repeat detection on identical name-and-argument calls",
      },
    ],
    explanation:
      "Swallowed errors give the model false observations, so it cannot change approach. Returning a flagged, specific error lets it stop or tell the user, and repeat detection catches any loop that remains. A lower limit only caps the damage, and blind retries in code multiply load on a failing service.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-the-agent-loop-parallel-results",
    lectures: [2],
    tags: ["the-agent-loop"],
    type: "mcq",
    prompt:
      "The model returns three tool_use blocks in one response. Two tools succeed and one times out. How should the loop send the results back with the Messages API?",
    answer: "One user message with three tool_result blocks, each matched by tool_use_id, with the timed-out one marked is_error and explained",
    options: [
      "One user message with three tool_result blocks, each matched by tool_use_id, with the timed-out one marked is_error and explained",
      "One user message with the two successful results only, since the failed call produced no result",
      "Three separate user messages, one per tool_result, sent in the order the tools finished",
      "Retry the timed-out tool until it succeeds, then send all three results as plain text in one message",
    ],
    explanation:
      "Every tool_use needs a matching tool_result, and parallel results belong in a single message. Dropping the failed call breaks the protocol, splitting results across messages discourages parallel calls, and unbounded retries can hang the loop.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-the-agent-loop-guards",
    lectures: [2],
    tags: ["the-agent-loop"],
    type: "multiple",
    prompt:
      "An interviewer asks you to harden a bare tool-calling loop for production. Which changes belong in your answer? Select all that apply.",
    answers: [
      "Stop after a maximum number of model calls and a token budget, sized from traces of successful runs",
      "Count identical tool-name-and-argument calls and intervene on repeats",
      "Check the stop reason before executing tool calls, so truncated calls are never run",
      "Return a status per exit reason, such as done, limit, loop, refusal and truncated",
    ],
    options: [
      "Stop after a maximum number of model calls and a token budget, sized from traces of successful runs",
      "Count identical tool-name-and-argument calls and intervene on repeats",
      "Check the stop reason before executing tool calls, so truncated calls are never run",
      "Return a status per exit reason, such as done, limit, loop, refusal and truncated",
      "Send full Python tracebacks to the model so it can debug failing tools",
      "Let exceptions from tools propagate so the run fails fast",
    ],
    explanation:
      "Limits, repeat detection, stop-reason checks and explicit exit statuses are the core guards. Tracebacks waste tokens and leak internals, and propagating exceptions kills runs the model could have recovered with a short error observation.",
    lessonAnchor: "interview-answer",
  },
];
