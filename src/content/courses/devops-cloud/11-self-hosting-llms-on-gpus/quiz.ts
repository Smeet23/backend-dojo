import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-self-hosting-gpus-cost-per-million",
    lectures: [11],
    tags: ["self-hosting-llms-on-gpus"],
    type: "number",
    prompt:
      "You run a 70B model with tensor parallelism on a node of 4 GPUs. Assume $3.60 per GPU-hour. A load test at your real prompt lengths shows 5,000 output tokens per second aggregate at your latency SLO. Over a month, the traffic you serve averages 40% of that capacity. What is your cost per million output tokens, in dollars? Give a whole number.",
    answer: 2,
    unit: "$ per 1M tokens",
    explanation:
      "Cost per hour = 4 × $3.60 = $14.40. Tokens served per hour = 5,000 × 3,600 × 0.40 = 7.2M. $14.40 ÷ 7.2 = $2.00 per million. At 100% utilization it would be $0.80, which is why utilization decides whether self-hosting beats the API.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-self-hosting-gpus-autoscale-signal",
    lectures: [11],
    tags: ["self-hosting-llms-on-gpus"],
    type: "mcq",
    prompt:
      "Your vLLM Deployment serves an internal batch-friendly summarization API where throughput per dollar matters more than tail latency. The current HPA uses GPU utilization at 70% and sits at max replicas all day. Which scaling signal should replace it?",
    answer: "Queue depth (vllm:num_requests_waiting) per replica, through KEDA",
    options: [
      "Queue depth (vllm:num_requests_waiting) per replica, through KEDA",
      "GPU memory usage at 85%, since memory is the real constraint for LLMs",
      "CPU utilization of the vLLM container at 70%",
      "GPU utilization with a higher 95% target so it scales up less often",
    ],
    explanation:
      "Queue depth measures waiting work, so it rises with demand and falls when replicas catch up. GKE and EKS recommend it for throughput-oriented serving. GPU memory is pre-allocated at about 90%, GPU utilization counts busy time rather than work, and the CPU barely reflects GPU work.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-self-hosting-gpus-startup-debug",
    lectures: [11],
    tags: ["self-hosting-llms-on-gpus"],
    type: "scenario",
    prompt:
      "A new vLLM pod for a 70B model shows 'Liveness probe failed: connection refused' about 60 seconds after start, then restarts. After five restarts it is in CrashLoopBackOff. Logs show it was still in the middle of loading safetensors shards each time. The liveness probe has initialDelaySeconds: 30 and failureThreshold: 3, and there is no startup probe.",
    fields: [
      {
        label: "Cause",
        options: [
          "Liveness checks start before the weights finish loading, so the kubelet kills the pod mid-load",
          "The GPU limit is missing, so the pod was scheduled on a CPU node",
          "The readiness probe is failing, which makes Kubernetes restart the container",
        ],
        answer: "Liveness checks start before the weights finish loading, so the kubelet kills the pod mid-load",
      },
      {
        label: "Fix",
        options: [
          "Add a startup probe on /health with a failureThreshold covering the measured load time, and cache weights on a PVC",
          "Remove the liveness probe permanently so the pod is never restarted",
          "Point the liveness probe at /health_generate so it waits for generation",
        ],
        answer: "Add a startup probe on /health with a failureThreshold covering the measured load time, and cache weights on a PVC",
      },
    ],
    explanation:
      "A startup probe holds off liveness until the server is up, and a local model cache shortens the load. Failed readiness only removes a pod from the Service; it never restarts it. The vLLM docs warn against using /health_generate for liveness, and removing liveness leaves a wedged engine running.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-self-hosting-gpus-memory-fit",
    lectures: [11],
    tags: ["self-hosting-llms-on-gpus"],
    type: "multiple",
    prompt:
      "You must serve Llama 3.1 70B at 8K context for about 20 concurrent users. Which statements are true? Select all that apply.",
    answers: [
      "FP16 weights alone are about 140 GB, so one 80 GB GPU cannot hold them",
      "INT4 weights (about 35–40 GB) can fit on one 80 GB GPU with room left for KV cache",
      "Tensor parallelism across two GPUs needs a memory-backed /dev/shm volume in the pod",
    ],
    options: [
      "FP16 weights alone are about 140 GB, so one 80 GB GPU cannot hold them",
      "INT4 weights (about 35–40 GB) can fit on one 80 GB GPU with room left for KV cache",
      "Tensor parallelism across two GPUs needs a memory-backed /dev/shm volume in the pod",
      "Quantizing weights to INT4 also shrinks the KV cache per token by 4×",
      "PagedAttention reduces the KV bytes needed per token, so 20 users fit in any configuration",
    ],
    explanation:
      "Weights are params × bytes per param. KV per token depends on KV precision, not weight precision. PagedAttention removes wasted reservations but does not shrink bytes per token. Tensor parallel workers share tensors through /dev/shm, so it must be large.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-self-hosting-gpus-spike-followup",
    lectures: [11],
    tags: ["self-hosting-llms-on-gpus"],
    type: "mcq",
    prompt:
      "Interviewer: \"Marketing sends a push notification and traffic triples within 60 seconds. New vLLM replicas take about 6 minutes to become ready. What's your design?\"",
    answer: "Keep warm headroom (min replicas plus spare GPU nodes), queue with timeouts, and overflow to a managed API through the gateway while new replicas start",
    options: [
      "Keep warm headroom (min replicas plus spare GPU nodes), queue with timeouts, and overflow to a managed API through the gateway while new replicas start",
      "Lower the KEDA threshold so scaling starts sooner; with a fast enough trigger, autoscaling alone absorbs the spike",
      "Scale to zero between spikes to save money, then scale out quickly when the push goes out",
      "Raise --max-num-seqs on existing replicas so they take all the extra load",
    ],
    explanation:
      "A spike shorter than the cold start can't be met by scaling alone, so you need headroom, a bounded queue and an overflow path. An earlier trigger still waits 6 minutes. Scale to zero makes it worse, and raising concurrency past the KV pool causes preemption and latency collapse.",
    lessonAnchor: "likely-follow-ups",
  },
];
