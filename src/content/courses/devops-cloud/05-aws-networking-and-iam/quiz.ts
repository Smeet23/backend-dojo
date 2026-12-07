import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-aws-networking-and-iam-nat-savings",
    lectures: [5],
    tags: ["aws-networking-and-iam"],
    type: "number",
    prompt:
      "Ingestion workers in private subnets download 4,000 GB a month from S3 through a NAT gateway that charges $0.045 per GB processed. You add an S3 gateway endpoint (no hourly or per-GB charge) to the workers' route tables, so all S3 traffic moves off the NAT. How many dollars a month does this save in NAT data-processing charges? Answer as a whole number of dollars.",
    answer: 180,
    unit: "USD/month",
    explanation:
      "4,000 GB × $0.045 = $180 a month. The NAT gateway's hourly charge stays, but S3 bytes now take the free gateway endpoint route instead of being processed by the NAT.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "devops-aws-networking-and-iam-db-firewall",
    lectures: [5],
    tags: ["aws-networking-and-iam"],
    type: "mcq",
    prompt:
      "Your RDS Postgres must accept connections only from the API's Fargate tasks. Tasks scale from 2 to 40 and get new private IPs each time they start. Which control fits best?",
    answer: "A database security group allowing 5432 with the app's security group as the source",
    options: [
      "A database security group allowing 5432 with the app's security group as the source",
      "A NACL on the data subnet allowing 5432 from each task's IP address",
      "A database security group allowing 5432 from the whole VPC CIDR",
      "A NACL on the data subnet denying 5432 from the public subnets' CIDRs",
    ],
    explanation:
      "Security groups can reference another security group, so any task carrying the app SG is allowed, whatever its IP. Per-IP NACL rules break as tasks churn, and allowing the whole VPC CIDR admits every other workload in the VPC.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-aws-networking-and-iam-bedrock-timeout",
    lectures: [5],
    tags: ["aws-networking-and-iam"],
    type: "scenario",
    prompt:
      "You moved ingestion workers from a public subnet to a new private subnet with no NAT gateway route. The task role allows bedrock:InvokeModel and s3:GetObject. Now every Bedrock call fails with a connect timeout after 60 seconds, while S3 reads work. There are no AccessDenied errors in the logs.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The subnet has no network path to the Bedrock runtime API, while an S3 gateway endpoint covers S3",
          "The task role is missing permission for the Bedrock model, so the call is silently dropped",
          "Bedrock does not support calls from private subnets",
        ],
        answer: "The subnet has no network path to the Bedrock runtime API, while an S3 gateway endpoint covers S3",
      },
      {
        label: "Best next step",
        options: [
          "Add a bedrock-runtime interface endpoint with private DNS and an SG allowing 443 from the app SG",
          "Attach the AdministratorAccess policy to the task role to rule out IAM",
          "Move the workers back to a public subnet and assign public IPs",
        ],
        answer: "Add a bedrock-runtime interface endpoint with private DNS and an SG allowing 443 from the app SG",
      },
    ],
    explanation:
      "A timeout means packets have nowhere to go. A permission problem returns an AccessDenied error quickly. The S3 gateway endpoint explains why S3 still works. A PrivateLink endpoint for bedrock-runtime gives Bedrock a private path without opening the subnet to the internet.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-aws-networking-and-iam-evaluation",
    lectures: [5],
    tags: ["aws-networking-and-iam"],
    type: "mcq",
    prompt:
      "A role's identity policy allows s3:GetObject on a bucket. The account's organization has an SCP that explicitly denies s3:GetObject unless the request comes through a specific VPC endpoint. The role calls GetObject from a laptop over the internet. What happens and why?",
    answer: "Denied, because an explicit deny in any applicable policy overrides every allow",
    options: [
      "Denied, because an explicit deny in any applicable policy overrides every allow",
      "Allowed, because the identity policy is more specific than the SCP",
      "Allowed, because SCPs only restrict IAM users, not roles",
      "Denied, but only if the bucket policy also lacks an allow for the role",
    ],
    explanation:
      "IAM evaluation checks explicit denies first, and an explicit deny in an SCP, a boundary, a resource policy or an identity policy wins. Specificity does not matter, and SCPs apply to roles in member accounts as well as users.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-aws-networking-and-iam-no-keys",
    lectures: [5],
    tags: ["aws-networking-and-iam"],
    type: "multiple",
    prompt:
      "An interviewer asks: \"Your RAG platform has a GitHub Actions pipeline, an ECS API service and an engineer on-call team. How do you remove all long-lived AWS access keys?\" Select all that apply.",
    answers: [
      "GitHub Actions assumes a deploy role through OIDC, with a trust condition on the repo and branch",
      "The ECS service uses a task role, so the SDK gets short-lived credentials automatically",
      "Engineers sign in through IAM Identity Center and get temporary role sessions",
    ],
    options: [
      "GitHub Actions assumes a deploy role through OIDC, with a trust condition on the repo and branch",
      "The ECS service uses a task role, so the SDK gets short-lived credentials automatically",
      "Engineers sign in through IAM Identity Center and get temporary role sessions",
      "Store one shared access key in Secrets Manager and have every component read it at start-up",
      "Rotate each IAM user's access key every 90 days with a scheduled Lambda",
    ],
    explanation:
      "OIDC federation, task roles and Identity Center all issue temporary STS credentials, so there is no static secret to leak. A shared key in Secrets Manager is still a long-lived key with a wide blast radius, and rotating user keys shortens their life but keeps them.",
    lessonAnchor: "interview-answer",
  },
];
