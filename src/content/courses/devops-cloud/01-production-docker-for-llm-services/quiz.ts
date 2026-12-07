import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-production-docker-for-llm-services-baked-weights-pull",
    lectures: [1],
    tags: ["production-docker-for-llm-services"],
    type: "number",
    prompt:
      "A teammate bakes an 8B-parameter model in bf16 (2 bytes per parameter) into the serving image. New nodes pull and extract images at an effective 250 MB/s. How many extra seconds does the baked-in model add to each cold node start? Use 1 GB = 1,000 MB and answer as a whole number.",
    answer: 64,
    unit: "s",
    explanation:
      "8 × 10⁹ parameters × 2 bytes = 16 GB = 16,000 MB. 16,000 ÷ 250 = 64 seconds, paid on every new node and every deploy that changes the image.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-production-docker-for-llm-services-base-image",
    lectures: [1],
    tags: ["production-docker-for-llm-services"],
    type: "mcq",
    prompt:
      "Your FastAPI service retrieves from pgvector and calls a hosted LLM API. It does no local inference. Which runtime base image fits best?",
    answer: "python:3.12-slim, with only the app's dependencies installed",
    options: [
      "python:3.12-slim, with only the app's dependencies installed",
      "nvidia/cuda runtime, so the service can move to local inference later",
      "python:3.12-alpine, because it is the smallest base",
      "nvidia/cuda devel, so any package with native code can compile",
    ],
    explanation:
      "With no local inference there is no use for CUDA libraries, which add GBs to every pull. Alpine uses musl, so many scientific Python wheels must compile from source or fail. Slim is glibc-based and small.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "devops-production-docker-for-llm-services-cut-streams",
    lectures: [1],
    tags: ["production-docker-for-llm-services"],
    type: "scenario",
    prompt:
      "After every deploy, some users see streamed answers stop mid-sentence. Container logs show no shutdown messages from uvicorn, and the old containers exit about 30 seconds after the deploy starts. The Dockerfile ends with `CMD uvicorn app.main:app --host 0.0.0.0`.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Shell-form CMD runs uvicorn under /bin/sh, which does not forward SIGTERM, so the app is SIGKILLed after the grace period",
          "The image is too large, so the new containers start too slowly to take over the streams",
          "The healthcheck interval is too long, so the old containers are marked unhealthy mid-stream",
        ],
        answer:
          "Shell-form CMD runs uvicorn under /bin/sh, which does not forward SIGTERM, so the app is SIGKILLed after the grace period",
      },
      {
        label: "Best next step",
        options: [
          "Switch to exec-form CMD, handle SIGTERM by draining in-flight streams, and set the grace period above the longest stream",
          "Add a retry loop in the client so dropped streams restart from the beginning",
          "Raise the container memory limit so the old process is not killed",
        ],
        answer:
          "Switch to exec-form CMD, handle SIGTERM by draining in-flight streams, and set the grace period above the longest stream",
      },
    ],
    explanation:
      "No shutdown log plus an exit at exactly the grace period means the app never saw SIGTERM and was force-killed. Exec form makes uvicorn PID 1 so it can drain. Client retries waste tokens and memory is unrelated.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-production-docker-for-llm-services-layer-cache",
    lectures: [1],
    tags: ["production-docker-for-llm-services"],
    type: "mcq",
    prompt:
      "The Dockerfile does `COPY . .` and then `RUN uv sync`. Every one-line code change reinstalls all dependencies. Why?",
    answer: "COPY . . includes the edited file, so that layer and every later layer, including the install, are rebuilt",
    options: [
      "COPY . . includes the edited file, so that layer and every later layer, including the install, are rebuilt",
      "Docker never caches RUN steps that download from the network",
      "Layer caching only works when the image is pushed to a registry first",
      "uv ignores its cache when it runs inside a container",
    ],
    explanation:
      "A layer is reused only if its inputs and all earlier layers are unchanged. Copying the lockfile first and installing before copying source keeps the install layer cached. RUN steps are cached normally, and local builds cache without a registry.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-production-docker-for-llm-services-secrets",
    lectures: [1],
    tags: ["production-docker-for-llm-services"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"How should an LLM provider API key reach your container?\" Select all acceptable approaches.",
    answers: [
      "Injected as an environment variable at run time from a secret manager by the platform",
      "Mounted as a file from a Kubernetes Secret backed by an external secret store",
      "Passed to a build step through a BuildKit secret mount when the build itself needs it",
    ],
    options: [
      "Injected as an environment variable at run time from a secret manager by the platform",
      "Mounted as a file from a Kubernetes Secret backed by an external secret store",
      "Passed to a build step through a BuildKit secret mount when the build itself needs it",
      "Set with ENV in the Dockerfile, since the registry is private",
      "Passed as a build ARG and deleted in a later RUN step",
    ],
    explanation:
      "Run-time injection and BuildKit secret mounts never write the key into a layer. ENV stores it in image metadata. An ARG used in a RUN shows up in the image history, and deleting it in a later layer does not remove it from the earlier one.",
    lessonAnchor: "likely-follow-ups",
  },
];
