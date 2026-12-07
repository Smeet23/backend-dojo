import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-aws-compute-choices-lambda-concurrency",
    lectures: [4],
    tags: ["aws-compute-choices"],
    type: "number",
    prompt:
      "You put a streaming chat endpoint on Lambda Event Functions. Peak traffic is 40 requests per second and each streamed answer takes 25 seconds on average. Each execution environment serves one request at a time. How many concurrent executions does this endpoint need at peak? Whole number.",
    answer: 1000,
    unit: "executions",
    explanation:
      "Concurrency = arrival rate × duration = 40 × 25 = 1,000. That equals the default regional concurrency quota, so this one endpoint would throttle every other function in the Region.",
    lessonAnchor: "example",
  },
  {
    id: "devops-aws-compute-choices-streaming-api",
    lectures: [4],
    tags: ["aws-compute-choices"],
    type: "mcq",
    prompt:
      "A team of three is launching a Python FastAPI service that streams answers from a hosted LLM over SSE. Traffic is steady during business hours, streams last 10–60 seconds, and nobody on the team knows Kubernetes. Which AWS compute fits best?",
    answer: "ECS on Fargate behind an ALB, for example created with ECS Express Mode",
    options: [
      "ECS on Fargate behind an ALB, for example created with ECS Express Mode",
      "Lambda Event Functions behind API Gateway, since the timeout is now 30 minutes",
      "EKS with a managed node group, so the service can move to GPUs later",
      "AWS App Runner, because it is the simplest container service",
    ],
    explanation:
      "Fargate runs a normal async server that holds many long streams per task, with no servers to manage. Lambda Event Functions hold one request per execution and Python needs an adapter to stream. EKS adds a platform the team can't run, and App Runner is closed to new customers.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "devops-aws-compute-choices-cut-at-60s",
    lectures: [4],
    tags: ["aws-compute-choices"],
    type: "scenario",
    prompt:
      "The chat API runs on Fargate behind an Application Load Balancer. After switching to a reasoning model, some requests fail. Every failure is a connection closed exactly 60 seconds after the request started, and all of them are requests where the model produced no tokens during that time. Requests that start streaming early finish fine, even when they run for 3 minutes.",
    fields: [
      {
        label: "Cause",
        options: [
          "The ALB idle timeout (60 s default) closes connections that send no data for 60 seconds",
          "Fargate tasks have a 60-second maximum request duration",
          "The ECS health check marks the task unhealthy during long requests",
        ],
        answer: "The ALB idle timeout (60 s default) closes connections that send no data for 60 seconds",
      },
      {
        label: "Fix",
        options: [
          "Send periodic SSE comment heartbeats while waiting, or raise the ALB idle timeout",
          "Move the endpoint to Lambda, which has no idle timeout",
          "Increase the task's CPU and memory so the model answers faster",
        ],
        answer: "Send periodic SSE comment heartbeats while waiting, or raise the ALB idle timeout",
      },
    ],
    explanation:
      "Only silent connections die, and long streams that keep sending data survive, which points at an idle timeout rather than a duration cap. Heartbeats keep the connection active. Task size doesn't change how long the hosted model thinks.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-aws-compute-choices-why-not-lambda",
    lectures: [4],
    tags: ["aws-compute-choices"],
    type: "multiple",
    prompt:
      "As of December 2026, which are valid reasons classic Lambda Event Functions are a poor fit for a high-traffic streaming LLM chat API? Select all that apply.",
    answers: [
      "Each execution environment serves one request at a time, so long streams use up concurrency",
      "You pay for billed duration while the function mostly waits on the model provider",
      "Native response streaming is only on Node.js managed runtimes, so Python needs an adapter or custom runtime",
    ],
    options: [
      "Each execution environment serves one request at a time, so long streams use up concurrency",
      "You pay for billed duration while the function mostly waits on the model provider",
      "Native response streaming is only on Node.js managed runtimes, so Python needs an adapter or custom runtime",
      "Event Functions cannot run longer than 15 minutes",
      "Lambda cannot return responses larger than 6 MB under any configuration",
    ],
    explanation:
      "Concurrency, cost while waiting and streaming support are the current objections. The Event Function timeout became 30 minutes on 2026-11-19, and streamed responses can reach 200 MB.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-aws-compute-choices-place-workloads",
    lectures: [4],
    tags: ["aws-compute-choices"],
    type: "scenario",
    prompt:
      "The interviewer asks you to place two more pieces of the RAG system on AWS compute.",
    fields: [
      {
        label: "S3 upload notification that validates the file and enqueues an ingestion job (under 2 seconds, very spiky)",
        options: [
          "Lambda Event Function triggered by the S3 event",
          "An always-on Fargate service polling S3 for new objects",
          "An EC2 instance running a cron job every minute",
        ],
        answer: "Lambda Event Function triggered by the S3 event",
      },
      {
        label: "Self-hosted 8B model served with vLLM",
        options: [
          "EC2 GPU instances, through an EKS GPU node group or ECS on EC2",
          "ECS on Fargate with the largest task size",
          "Lambda Web Functions with maximum memory",
        ],
        answer: "EC2 GPU instances, through an EKS GPU node group or ECS on EC2",
      },
    ],
    explanation:
      "Short, spiky, event-driven work is what Lambda is built for, with native S3 triggers and no idle cost. vLLM needs a GPU, which Fargate does not offer and Web Functions (2 vCPU, 2 GB) cannot provide, so it runs on EC2 GPU capacity.",
    lessonAnchor: "example",
  },
];
