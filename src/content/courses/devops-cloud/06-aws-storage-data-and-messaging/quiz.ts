import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-aws-storage-data-and-messaging-wcu",
    lectures: [6],
    tags: ["aws-storage-data-and-messaging"],
    type: "number",
    prompt:
      "A DynamoDB table stores chat turns. At peak it takes 1,200 standard writes per second, and each item is 2.5 KB. One WCU writes an item of up to 1 KB per second, and item sizes round up to the next whole KB. How many WCU does the table need at peak? Answer as a whole number.",
    answer: 3600,
    unit: "WCU",
    explanation:
      "2.5 KB rounds up to 3 KB, so each write costs 3 WCU. 1,200 × 3 = 3,600 WCU. That is more than one partition's 1,000 WCU limit, so the partition key must spread writes across at least four partitions.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-aws-storage-data-and-messaging-fanout",
    lectures: [6],
    tags: ["aws-storage-data-and-messaging"],
    type: "mcq",
    prompt:
      "When a document finishes uploading, three independent services must react: the indexer, an audit logger and a billing counter. Each must retry on its own failures without affecting the others, and a slow indexer must not slow billing. Which design fits best?",
    answer: "Publish to an SNS topic with one SQS queue subscribed per consumer, each with its own DLQ",
    options: [
      "Publish to an SNS topic with one SQS queue subscribed per consumer, each with its own DLQ",
      "Send to one SQS queue that all three services poll",
      "Write to a Kinesis stream with one shard and have each service read from it",
      "Have the API call each of the three services over HTTP in sequence",
    ],
    explanation:
      "SNS-to-SQS fan-out gives each consumer its own copy, its own backlog and its own retry and DLQ policy. A shared SQS queue delivers each message to only one consumer. Kinesis would work, but a single shard adds ordering and throughput limits that nothing here needs. Sequential HTTP couples all three services' failures to the upload.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "devops-aws-storage-data-and-messaging-double-embed",
    lectures: [6],
    tags: ["aws-storage-data-and-messaging"],
    type: "scenario",
    prompt:
      "Ingestion workers poll an SQS standard queue with the default visibility timeout. Small PDFs are fine. For large PDFs, which take 2–4 minutes to embed, the chunks table shows each chunk twice, Bedrock spend per document doubles, and ApproximateReceiveCount on those messages is 2 or 3.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Processing outlasts the 30-second visibility timeout, so the message reappears and another worker takes it",
          "SQS standard queues deliver every message exactly twice by design",
          "The S3 event notification fires once per multipart part",
        ],
        answer: "Processing outlasts the 30-second visibility timeout, so the message reappears and another worker takes it",
      },
      {
        label: "Best next step",
        options: [
          "Raise the visibility timeout above worst-case processing or heartbeat it, and upsert chunks on (doc_id, chunk_no)",
          "Switch to a FIFO queue, which prevents a message from being processed twice",
          "Delete the message as soon as it is received, before processing starts",
        ],
        answer: "Raise the visibility timeout above worst-case processing or heartbeat it, and upsert chunks on (doc_id, chunk_no)",
      },
    ],
    explanation:
      "A rising receive count on slow messages means they became visible again before being deleted. Fix the timeout and make writes idempotent, because at-least-once delivery can still produce occasional duplicates. FIFO deduplication covers duplicate sends, not slow consumers. Deleting the message on receive loses the job if the worker crashes.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-aws-storage-data-and-messaging-presign",
    lectures: [6],
    tags: ["aws-storage-data-and-messaging"],
    type: "multiple",
    prompt:
      "Which statements about S3 presigned URLs are true? Select all that apply.",
    answers: [
      "A URL signed with role session credentials stops working when that session expires, even if ExpiresIn is longer",
      "A presigned PUT does not limit upload size, while a presigned POST policy can enforce a content-length range",
      "The URL can only perform operations that its signer is allowed to perform",
    ],
    options: [
      "A URL signed with role session credentials stops working when that session expires, even if ExpiresIn is longer",
      "A presigned PUT does not limit upload size, while a presigned POST policy can enforce a content-length range",
      "The URL can only perform operations that its signer is allowed to perform",
      "Generating a presigned URL calls S3, which records the URL and can revoke it individually",
      "Any presigned URL can be valid for up to 7 days, whatever credentials signed it",
    ],
    explanation:
      "Presigning is a local SigV4 computation, so S3 keeps no record of issued URLs. Revoking means revoking the signer's credentials. Validity is capped by the signer's credentials: 7 days only with IAM user keys. The signer's permissions bound what the URL can do.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-aws-storage-data-and-messaging-ingest-order",
    lectures: [6],
    tags: ["aws-storage-data-and-messaging"],
    type: "order",
    prompt:
      "Put the steps of a reliable document-ingestion path in order.",
    steps: [
      "API authenticates the user, records a pending document row and returns a short-lived presigned upload",
      "Client uploads the bytes directly to S3",
      "S3 sends an ObjectCreated notification to an SQS queue",
      "Worker receives the message with a visibility timeout longer than its processing time",
      "Worker parses, embeds and upserts chunks, then marks the document ready",
      "Worker deletes the message only after the database commit succeeds",
    ],
    explanation:
      "Recording intent first lets the API track and clean up uploads. Bytes go directly to S3, the event decouples upload from processing, and deleting the message last keeps the at-least-once guarantee: a crash before the commit means the job is retried.",
    lessonAnchor: "example",
  },
];
