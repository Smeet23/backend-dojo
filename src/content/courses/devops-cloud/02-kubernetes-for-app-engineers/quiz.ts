import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-kubernetes-for-app-engineers-hpa-replicas",
    lectures: [2],
    tags: ["kubernetes-for-app-engineers"],
    type: "number",
    prompt:
      "An HPA scales the RAG API on a custom metric: in-flight requests per pod, target 20. There are 6 pods averaging 30 in-flight requests each, and maxReplicas is 20. How many replicas does the HPA ask for? Whole number.",
    answer: 9,
    unit: "pods",
    explanation:
      "desiredReplicas = ceil(currentReplicas × current / target) = ceil(6 × 30 / 20) = ceil(9) = 9. The ratio 1.5 is well outside the 10% tolerance, so the HPA acts.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-kubernetes-for-app-engineers-scaling-signal",
    lectures: [2],
    tags: ["kubernetes-for-app-engineers"],
    type: "mcq",
    prompt:
      "Your API pods mostly wait on a hosted LLM provider. At peak, p95 latency doubles and requests queue in the app, but pod CPU stays around 25%, so the CPU-based HPA never scales out. What should the HPA scale on?",
    answer: "In-flight requests per pod, exposed through Prometheus with an adapter or KEDA",
    options: [
      "In-flight requests per pod, exposed through Prometheus with an adapter or KEDA",
      "A lower CPU target, such as 15%, so the HPA reacts sooner",
      "Memory utilization, since each open stream holds a buffer",
      "A fixed high replica count, since autoscaling cannot follow I/O-bound load",
    ],
    explanation:
      "I/O-bound pods saturate on concurrency, not CPU, so in-flight requests track real load. A very low CPU target scales on noise. Memory per stream is small and lags, and a fixed count wastes money off-peak.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "devops-kubernetes-for-app-engineers-model-load-loop",
    lectures: [2],
    tags: ["kubernetes-for-app-engineers"],
    type: "scenario",
    prompt:
      "A new model-server Deployment never becomes ready. `kubectl get pods` shows RESTARTS climbing and status CrashLoopBackOff. `kubectl describe pod` shows 'Liveness probe failed: connection refused' about 30 seconds after each start. Logs show the model is still loading weights when the container is killed. Weights take about 3 minutes to load.",
    fields: [
      {
        label: "Cause",
        options: [
          "The liveness probe fails during the long model load and restarts the container before it can serve",
          "The container is OOMKilled while loading weights into memory",
          "The readiness probe failure is restarting the container",
        ],
        answer: "The liveness probe fails during the long model load and restarts the container before it can serve",
      },
      {
        label: "Fix",
        options: [
          "Add a startup probe with periodSeconds × failureThreshold above the worst-case load time",
          "Remove the readiness probe so traffic arrives sooner",
          "Raise the memory limit to twice the model size",
        ],
        answer: "Add a startup probe with periodSeconds × failureThreshold above the worst-case load time",
      },
    ],
    explanation:
      "The describe output names the liveness probe, and 3 × 10 s is far shorter than a 3-minute load. A startup probe holds off liveness until the server is up. Readiness never restarts containers, and an OOMKill would show reason OOMKilled.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-kubernetes-for-app-engineers-requests-limits",
    lectures: [2],
    tags: ["kubernetes-for-app-engineers"],
    type: "mcq",
    prompt:
      "A container has requests of cpu: 500m, memory: 1Gi and limits of cpu: 1, memory: 1Gi. Under load it tries to use 2 CPUs and 1.5Gi of memory. What happens?",
    answer: "CPU is throttled to 1 core, and the container is OOMKilled when it exceeds 1Gi of memory",
    options: [
      "CPU is throttled to 1 core, and the container is OOMKilled when it exceeds 1Gi of memory",
      "Both overruns are throttled, because limits only slow a container down",
      "The container is OOMKilled for CPU and throttled for memory",
      "The scheduler moves the pod to a node with more free capacity",
    ],
    explanation:
      "CPU is compressible, so the kernel throttles it at the limit. Memory is not compressible, so exceeding the limit kills the process with exit code 137. The scheduler places pods only when they're created and never moves running pods.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-kubernetes-for-app-engineers-gpu-isolation",
    lectures: [2],
    tags: ["kubernetes-for-app-engineers"],
    type: "multiple",
    prompt:
      "You add a GPU node pool for a vLLM Deployment. An interviewer asks how you make sure only GPU workloads land on those nodes and that each vLLM pod gets a GPU. Select all that apply.",
    answers: [
      "Taint the GPU nodes and give only the vLLM pods a matching toleration",
      "Add a node selector or node affinity on the vLLM pods for the GPU pool",
      "Set nvidia.com/gpu: 1 in the vLLM container's limits",
    ],
    options: [
      "Taint the GPU nodes and give only the vLLM pods a matching toleration",
      "Add a node selector or node affinity on the vLLM pods for the GPU pool",
      "Set nvidia.com/gpu: 1 in the vLLM container's limits",
      "Request nvidia.com/gpu: 0.5 so two vLLM pods share each GPU",
      "Set a high CPU request on the vLLM pods so the scheduler picks the bigger GPU nodes",
    ],
    explanation:
      "The taint keeps other pods off, the selector pulls vLLM onto the pool, and the extended resource reserves a whole GPU. GPUs are requested in whole units unless MIG or time-slicing is set up, and CPU requests don't target GPU nodes.",
    lessonAnchor: "under-the-hood",
  },
];
