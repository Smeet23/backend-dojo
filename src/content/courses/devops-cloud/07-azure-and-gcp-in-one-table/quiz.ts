import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-azure-and-gcp-in-one-table-quota-rpm",
    lectures: [7],
    tags: ["azure-and-gcp-in-one-table"],
    type: "number",
    prompt:
      "Your Azure subscription has 240,000 TPM of quota for an older chat model, Global Standard, in East US. Production uses a deployment with 150,000 TPM and staging one with 30,000 TPM. You create an eval deployment and give it all the remaining quota. For this model, each 1,000 TPM of capacity also grants 6 requests per minute. What RPM limit does the eval deployment get? Answer as a whole number.",
    answer: 360,
    unit: "RPM",
    explanation:
      "Remaining quota: 240,000 − 150,000 − 30,000 = 60,000 TPM. That is 60 units of 1,000 TPM, and 60 × 6 = 360 RPM. Quota is shared by every deployment of that model and deployment type in the subscription and region.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "devops-azure-and-gcp-in-one-table-keyless",
    lectures: [7],
    tags: ["azure-and-gcp-in-one-table"],
    type: "mcq",
    prompt:
      "Your API runs on Azure Container Apps as three apps (api, worker, evals) that all call the same Azure OpenAI resource. Security forbids API keys. You redeploy and recreate apps often, and you want one place to grant model access. What do you use?",
    answer: "One user-assigned managed identity attached to all three apps, with a Cognitive Services OpenAI User role assignment on the resource",
    options: [
      "One user-assigned managed identity attached to all three apps, with a Cognitive Services OpenAI User role assignment on the resource",
      "A system-assigned managed identity on each app, re-granted the role after every recreate",
      "The Azure OpenAI key stored in Key Vault and read by each app at start-up",
      "An Entra ID app registration with a client secret stored as an environment variable",
    ],
    explanation:
      "A user-assigned identity is its own resource, so it survives app recreation and can be shared, and one role assignment covers all three apps. System-assigned identities are deleted with their app, so recreating an app means granting access again. A key in Key Vault and a client secret are both still long-lived secrets.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-azure-and-gcp-in-one-table-403",
    lectures: [7],
    tags: ["azure-and-gcp-in-one-table"],
    type: "scenario",
    prompt:
      "You switch a Container App from an Azure OpenAI API key to DefaultAzureCredential. The app has a user-assigned managed identity attached, and you made no other changes. Every model call now returns 401/403 PermissionDenied. Locally, with az login as a subscription Owner, the same code works.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The managed identity has no RBAC role assignment on the Azure OpenAI resource",
          "Managed identities cannot call Azure OpenAI, only Blob Storage and Key Vault",
          "The API version is too old to support token authentication",
        ],
        answer: "The managed identity has no RBAC role assignment on the Azure OpenAI resource",
      },
      {
        label: "Best next step",
        options: [
          "Assign Cognitive Services OpenAI User to the identity at the resource scope, and set AZURE_CLIENT_ID if several identities are attached",
          "Grant the identity Owner on the subscription so it matches your local permissions",
          "Re-enable the API key as a fallback whenever token auth fails",
        ],
        answer: "Assign Cognitive Services OpenAI User to the identity at the resource scope, and set AZURE_CLIENT_ID if several identities are attached",
      },
    ],
    explanation:
      "Attaching an identity gives the app a principal, not permissions. Locally it works because your user is Owner. Grant the narrowest data-plane role at the resource scope. Subscription Owner violates least privilege, and a key fallback reintroduces the secret you removed.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-azure-and-gcp-in-one-table-mapping",
    lectures: [7],
    tags: ["azure-and-gcp-in-one-table"],
    type: "multiple",
    prompt:
      "Which mappings and statements are accurate as of December 2026? Select all that apply.",
    answers: [
      "GCP's VPC is a global resource with regional subnets, while AWS VPCs and Azure VNets are regional",
      "Vertex AI services continue under the Gemini Enterprise Agent Platform, for example Agent Engine is now Agent Runtime",
      "Private Link private endpoints on Azure and Private Service Connect on GCP fill the role of AWS PrivateLink interface endpoints",
    ],
    options: [
      "GCP's VPC is a global resource with regional subnets, while AWS VPCs and Azure VNets are regional",
      "Vertex AI services continue under the Gemini Enterprise Agent Platform, for example Agent Engine is now Agent Runtime",
      "Private Link private endpoints on Azure and Private Service Connect on GCP fill the role of AWS PrivateLink interface endpoints",
      "An Azure resource group is the equivalent of an AWS account as the billing and quota boundary",
      "Vertex AI was shut down in 2026 and its models are no longer available on Google Cloud",
    ],
    explanation:
      "The subscription, not the resource group, is Azure's account-level boundary for billing, quota and isolation. Vertex AI was renamed and extended on 2026-04-22, not shut down, and its services continue with new names and redirects.",
    lessonAnchor: "example",
  },
  {
    id: "devops-azure-and-gcp-in-one-table-translate",
    lectures: [7],
    tags: ["azure-and-gcp-in-one-table"],
    type: "scenario",
    prompt:
      "An interviewer at a GCP startup says: \"You built ingestion on AWS with presigned S3 uploads, SQS with a DLQ, RDS Postgres with pgvector, Fargate workers and a task role. Translate it to GCP.\"",
    fields: [
      {
        label: "Uploads, queue and database",
        options: [
          "Signed URLs on Cloud Storage, Pub/Sub with a dead-letter topic, Cloud SQL for PostgreSQL or AlloyDB with pgvector",
          "Firestore for uploads, Eventarc as the work queue, Bigtable for vectors",
          "Cloud Storage with public write access, Cloud Tasks with no retry limit, Spanner for vectors",
        ],
        answer: "Signed URLs on Cloud Storage, Pub/Sub with a dead-letter topic, Cloud SQL for PostgreSQL or AlloyDB with pgvector",
      },
      {
        label: "Compute and identity",
        options: [
          "Cloud Run services or jobs running as a dedicated service account with minimal roles",
          "Compute Engine VMs using the default compute service account",
          "Cloud Run with a downloaded service account key stored in Secret Manager",
        ],
        answer: "Cloud Run services or jobs running as a dedicated service account with minimal roles",
      },
    ],
    explanation:
      "Each AWS block has a direct GCP equivalent: signed URLs, Pub/Sub dead-letter topics and managed Postgres with pgvector. The identity equivalent of a task role is a dedicated service account attached to the workload. The default service account is usually over-privileged, and a downloaded key is a long-lived secret.",
    lessonAnchor: "interview-answer",
  },
];
