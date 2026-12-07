import type { Course, Lecture } from "@/lib/types";

export const course: Course = {
  id: "devops-cloud",
  track: "devops",
  title: "DevOps & Cloud Essentials",
  summary: "What an AI engineer needs to ship: production Docker, Kubernetes for app engineers, CI/CD with eval gates, core AWS with Azure and GCP equivalents, managed LLM platforms, GPU serving and SLOs.",
};

export const lectures: Lecture[] = [
  { id: 1, slug: "production-docker-for-llm-services", title: "Production Docker for LLM services", summary: "Multi-stage builds, layer order, non-root, CUDA image size and compose with Postgres and Redis.", minutes: 10, available: true },
  { id: 2, slug: "kubernetes-for-app-engineers", title: "Kubernetes for app engineers", summary: "Pods, Deployments, Services, Ingress, config, probes, rollouts and debugging failing pods.", minutes: 9, available: true },
  { id: 3, slug: "ci-cd-with-eval-gates", title: "CI/CD with eval gates", summary: "GitHub Actions from PR to prod, OIDC instead of stored keys, eval gates and rollback.", minutes: 10, available: true },
  { id: 4, slug: "aws-compute-choices", title: "AWS compute choices", summary: "EC2 vs ECS/Fargate vs Lambda, and why Lambda limits matter for LLM calls.", minutes: 11, available: true, verified: { what: "AWS docs (Lambda, App Runner, ECS)", on: "2026-12" } },
  { id: 5, slug: "aws-networking-and-iam", title: "AWS networking and IAM", summary: "VPCs, subnets, NAT, security groups, PrivateLink and least-privilege IAM roles.", minutes: 10, available: true, verified: { what: "AWS pricing and IAM docs", on: "2026-12" } },
  { id: 6, slug: "aws-storage-data-and-messaging", title: "AWS storage, data and messaging", summary: "S3 presigned uploads, RDS with pgvector, DynamoDB keys and SQS with dead-letter queues.", minutes: 10, available: true, verified: { what: "AWS S3, SQS and DynamoDB docs", on: "2026-12" } },
  { id: 7, slug: "azure-and-gcp-in-one-table", title: "Azure and GCP in one table", summary: "The service equivalents across clouds, and managed identities.", minutes: 11, available: true, verified: { what: "Azure, Google Cloud and AWS naming", on: "2026-12" } },
  { id: 8, slug: "managed-llm-platforms", title: "Managed LLM platforms", summary: "Bedrock, Microsoft Foundry and Vertex/Gemini: quotas, batch, caching, provisioned throughput and guardrails.", minutes: 12, available: true, verified: { what: "Bedrock, Foundry and Agent Platform docs", on: "2026-12" } },
  { id: 9, slug: "terraform-essentials", title: "Terraform essentials", summary: "Plan and apply, remote locked state, modules and drift.", minutes: 9, available: true, verified: { what: "Terraform 1.11+ docs", on: "2026-12" } },
  { id: 10, slug: "observability-slos-and-incidents", title: "Observability, SLOs and incidents", summary: "RED and USE metrics, OpenTelemetry, SLOs, error budgets and burn-rate alerts.", minutes: 10, available: true },
  { id: 11, slug: "self-hosting-llms-on-gpus", title: "Self-hosting LLMs on GPUs", summary: "vLLM on Kubernetes: GPU requests, shared memory, model caches, readiness and queue-based autoscaling.", minutes: 10, available: true, verified: { what: "vLLM docs", on: "2026-12" } },
  { id: 12, slug: "project-deploy-the-rag-service", title: "Project: deploy the RAG service", summary: "Ship the capstone to AWS with Terraform and GitHub Actions.", minutes: 11, available: true, verified: { what: "AWS pricing pages", on: "2026-12" } },
];
