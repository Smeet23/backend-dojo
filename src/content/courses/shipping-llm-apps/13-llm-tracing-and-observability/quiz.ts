import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "shipping-llm-tracing-and-observability-cost-from-spans",
    lectures: [13],
    tags: ["llm-tracing-and-observability"],
    type: "number",
    prompt:
      "A model-call span reports gen_ai.usage.input_tokens = 8,000 (of which gen_ai.usage.cache_read.input_tokens = 6,000) and gen_ai.usage.output_tokens = 400. Prices: $3 per million uncached input tokens, $0.30 per million cached input tokens, $15 per million output tokens. What do 1,000 such requests cost, in dollars, to one decimal place?",
    answer: 13.8,
    unit: "$",
    explanation:
      "Uncached input is 8,000 − 6,000 = 2,000 tokens × $3/M = $0.006. Cached is 6,000 × $0.30/M = $0.0018. Output is 400 × $15/M = $0.006. That is $0.0138 per request, so $13.8 per 1,000. Input tokens include cached tokens, so subtract them before pricing.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-llm-tracing-and-observability-instrument-choice",
    lectures: [13],
    tags: ["llm-tracing-and-observability"],
    type: "mcq",
    prompt:
      "Your company has a Go API gateway and Python agent services already traced with OpenTelemetry into Grafana Tempo. Legal requires prompts to stay in your own cloud account. The team wants an LLM-focused trace UI with sessions and scores. Which approach fits best?",
    answer:
      "Instrument the agents with OTel GenAI conventions and export to a self-hosted LLM observability backend such as Langfuse or Phoenix, keeping content capture redacted",
    options: [
      "Instrument the agents with OTel GenAI conventions and export to a self-hosted LLM observability backend such as Langfuse or Phoenix, keeping content capture redacted",
      "Add a hosted vendor's tracing decorator to every agent function and send full prompts to its cloud",
      "Rely on the LLM gateway's request logs, since every model call passes through it",
      "Log each prompt and response as a JSON line and query the logs when something breaks",
    ],
    explanation:
      "OTel joins the agent spans to the existing service traces and keeps the backend swappable, and self-hosting meets the residency rule. A hosted decorator sends prompts out and adds lock-in. Gateway logs stop at the request boundary, and flat logs lose the span tree.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "shipping-llm-tracing-and-observability-missing-spans",
    lectures: [13],
    tags: ["llm-tracing-and-observability"],
    type: "scenario",
    prompt:
      "You moved your RAG endpoint to a serverless function. Traces in your backend are now incomplete: about 30% of requests have only the root span, or no trace at all, while the function logs show every model call succeeded. Locally, every trace is complete.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The batch span exporter has not flushed when the function returns and the runtime freezes",
          "The trace sampler is configured to drop 30% of traces",
          "The model provider stopped returning token usage for streamed responses",
        ],
        answer: "The batch span exporter has not flushed when the function returns and the runtime freezes",
      },
      {
        label: "Fix",
        options: [
          "Force a flush of the tracer provider before the handler returns",
          "Switch to a different tracing vendor",
          "Turn on full prompt and response capture so spans are larger and sent sooner",
        ],
        answer: "Force a flush of the tracer provider before the handler returns",
      },
    ],
    explanation:
      "Exporters batch spans in the background, and serverless runtimes can freeze right after the response, so the batch is lost. A sampler would drop whole traces consistently, including locally. Flushing before returning fixes it with any vendor.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "shipping-llm-tracing-and-observability-conventions",
    lectures: [13],
    tags: ["llm-tracing-and-observability"],
    type: "multiple",
    prompt:
      "Which statements about the OpenTelemetry GenAI semantic conventions (as of December 2026) are correct? Select all that apply.",
    answers: [
      "A tool call span is named execute_tool followed by the tool name",
      "Prompt and response content is opt-in and not captured by default",
      "The attributes are still marked Development, so names can change between releases",
    ],
    options: [
      "A tool call span is named execute_tool followed by the tool name",
      "Prompt and response content is opt-in and not captured by default",
      "The attributes are still marked Development, so names can change between releases",
      "Each model-call span carries a standard cost attribute reported by the provider",
      "They only work with LangSmith, because LangChain wrote them",
    ],
    explanation:
      "Tool spans follow `execute_tool {tool name}`, content capture defaults to none because it holds PII, and the GenAI conventions are still in Development. There is no standard cost attribute: you compute cost from token counts and a price table. The conventions are vendor-neutral and read by many backends.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "shipping-llm-tracing-and-observability-rag-diagnosis",
    lectures: [13],
    tags: ["llm-tracing-and-observability"],
    type: "scenario",
    prompt:
      "An interviewer says: \"Your HR bot told an employee there's no limit on annual leave. Walk me through finding the cause with traces.\" You open the trace. The retrieval span returned 4 chunks, one of which says \"Employees receive 18 days of paid annual leave.\" The prompt span shows the system instruction \"Use the context if it seems helpful, otherwise answer freely.\"",
    fields: [
      {
        label: "Which component failed?",
        options: [
          "The generator: the right chunk was retrieved, but the prompt let the model ignore it",
          "The retriever: it returned too few chunks",
          "The embedding model: it ranked the leave chunk too low",
        ],
        answer: "The generator: the right chunk was retrieved, but the prompt let the model ignore it",
      },
      {
        label: "Next step",
        options: [
          "Restore a strict answer-only-from-context instruction, add this case to the golden set and track a groundedness eval",
          "Raise k from 4 to 10 so the model sees more context",
          "Switch to a larger embedding model and re-index the corpus",
        ],
        answer:
          "Restore a strict answer-only-from-context instruction, add this case to the golden set and track a groundedness eval",
      },
    ],
    explanation:
      "The retrieval span proves the evidence reached the prompt, so retrieval is fine. The prompt span shows the loosened instruction. Changing k or embeddings would not fix a model that is allowed to ignore context.",
    lessonAnchor: "likely-follow-ups",
  },
];
