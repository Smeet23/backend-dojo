import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-deploy-rag-fargate-cost",
    lectures: [12],
    tags: ["project-deploy-the-rag-service"],
    type: "number",
    prompt:
      "Your RAG API runs as 2 Fargate tasks, each with 1 vCPU and 2 GB of memory, all month (730 hours). Use simplified prices of $0.04 per vCPU-hour and $0.0045 per GB-hour. What is the monthly Fargate compute cost in dollars? Round to the nearest whole dollar.",
    answer: 72,
    unit: "$/month",
    explanation:
      "Per task-hour: 1 × $0.04 + 2 × $0.0045 = $0.049. Two tasks: $0.098 per hour. × 730 hours = $71.54, which rounds to $72. The ALB, public IPs and RDS come on top, so always estimate line by line.",
    lessonAnchor: "cost-estimate",
  },
  {
    id: "devops-deploy-rag-nat-choice",
    lectures: [12],
    tags: ["project-deploy-the-rag-service"],
    type: "mcq",
    prompt:
      "For a portfolio deployment with a budget under $100 a month, your Fargate tasks must call an external LLM API, and nothing on the internet should reach the tasks directly. RDS must stay private. Which network design fits best?",
    answer: "Tasks in public subnets with public IPs and a security group that only admits the ALB; RDS in private subnets",
    options: [
      "Tasks in public subnets with public IPs and a security group that only admits the ALB; RDS in private subnets",
      "Tasks and RDS in private subnets with one NAT gateway per AZ for outbound calls",
      "Tasks and RDS both in public subnets with publicly_accessible enabled on RDS for easier debugging",
      "Tasks in private subnets with no NAT gateway and no endpoints, so all outbound traffic is blocked",
    ],
    explanation:
      "Security groups block unsolicited inbound traffic, so a public IP used only for outbound calls is acceptable for a demo, and it avoids about $33 a month per NAT gateway. NATs in every AZ are the production pattern but break this budget. A public RDS fails the requirement, and fully private tasks can't reach the LLM API.",
    lessonAnchor: "decision-log-to-write",
  },
  {
    id: "devops-deploy-rag-secret-pull-debug",
    lectures: [12],
    tags: ["project-deploy-the-rag-service"],
    type: "scenario",
    prompt:
      "After you add LLM_API_KEY to the task definition's secrets block, new tasks stop before the container starts. The ECS event says: \"ResourceInitializationError: unable to pull secrets or registry auth ... AccessDeniedException ... secretsmanager:GetSecretValue\". The task role has secretsmanager:GetSecretValue on that secret.",
    fields: [
      {
        label: "Cause",
        options: [
          "The task execution role, which ECS uses to inject secrets at startup, lacks GetSecretValue on the secret",
          "The application code calls Secrets Manager before the network is ready",
          "The secret value is too large to pass as an environment variable",
        ],
        answer: "The task execution role, which ECS uses to inject secrets at startup, lacks GetSecretValue on the secret",
      },
      {
        label: "Fix",
        options: [
          "Grant the execution role secretsmanager:GetSecretValue on that secret's ARN in Terraform and redeploy",
          "Move the API key into the task definition's plain environment block",
          "Give the task role secretsmanager:* on all resources",
        ],
        answer: "Grant the execution role secretsmanager:GetSecretValue on that secret's ARN in Terraform and redeploy",
      },
    ],
    explanation:
      "The ECS agent fetches valueFrom secrets with the execution role before your code runs. The task role is what your app uses at runtime. Plain environment values leak the key into the task definition, and wildcards break least privilege.",
    lessonAnchor: "build-steps",
  },
  {
    id: "devops-deploy-rag-oidc-trust",
    lectures: [12],
    tags: ["project-deploy-the-rag-service"],
    type: "mcq",
    prompt:
      "Your deploy role trusts GitHub's OIDC provider. Which statement about how the trust policy protects it is correct?",
    answer: "The sub condition restricts which repo and branch can assume the role; without it, any GitHub repo's workflow could request credentials for it",
    options: [
      "The sub condition restricts which repo and branch can assume the role; without it, any GitHub repo's workflow could request credentials for it",
      "Only workflows in your GitHub organization can get tokens from GitHub's OIDC provider, so an aud condition alone is enough",
      "The role is safe as long as id-token: write is set only in your own workflows",
      "OIDC still needs an AWS access key stored in GitHub to sign the AssumeRoleWithWebIdentity call",
    ],
    explanation:
      "GitHub's OIDC issuer is shared by every repository, and aud is the same for all of them, so the sub claim (repo:owner/name:ref:refs/heads/main) is what pins the role to your workflow. Permissions in your own workflow don't stop other repos from minting tokens, and no stored key is involved.",
    lessonAnchor: "how-to-defend-it",
  },
  {
    id: "devops-deploy-rag-pipeline-order",
    lectures: [12],
    tags: ["project-deploy-the-rag-service"],
    type: "order",
    prompt: "Put the steps of the merge-to-main deploy job in order.",
    steps: [
      "Run unit tests and the offline eval gate",
      "Assume the deploy role through OIDC",
      "Build the image and push it to ECR tagged with the git SHA",
      "Run the migrate command as a one-off ECS task and wait for exit 0",
      "Register the new task definition, update the service and wait for stability",
    ],
    explanation:
      "Cheap checks fail fast before any AWS work. Credentials are needed to push. Migrations run before the new code takes traffic, which is safe because they follow expand/contract. The deploy waits for stability so the circuit breaker's result decides whether the job passes.",
    lessonAnchor: "build-steps",
  },
];
