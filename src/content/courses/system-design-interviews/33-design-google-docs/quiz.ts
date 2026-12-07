import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "sd-design-google-docs-op-bandwidth",
    lectures: [33],
    tags: ["design-google-docs"],
    type: "number",
    prompt:
      "At peak, 2 million people are editing documents. Each sends 4 operations per second after client batching, and each operation is 60 bytes on the wire. What is the total inbound operation bandwidth in MB/s (1 MB = 10^6 bytes)? Give a whole number.",
    answer: 480,
    unit: "MB/s",
    explanation:
      "2,000,000 × 4 = 8M ops/s. 8M × 60 B = 480,000,000 B/s = 480 MB/s. It is spread over many documents, so each collaboration server sees only a small slice.",
    lessonAnchor: "estimates",
  },
  {
    id: "sd-design-google-docs-ot-or-crdt",
    lectures: [33],
    tags: ["design-google-docs"],
    type: "mcq",
    prompt:
      "You are designing a note-taking app for field engineers who often work offline for days, then sync. Devices should also sync directly with each other on a local network with no server. Which approach fits best?",
    options: [
      "A CRDT, because operations commute and replicas converge without a central sequencer",
      "Client-server OT, because a single sequencer gives the simplest convergence guarantee",
      "Last-writer-wins on the whole document, using device timestamps",
      "Paragraph-level locks acquired from the server before editing",
    ],
    answer: "A CRDT, because operations commute and replicas converge without a central sequencer",
    explanation:
      "Client-server OT needs a server to order operations, and long offline backlogs make transforms slow. Timestamps drift and last-writer-wins loses work, and locks cannot be taken offline. CRDTs pay in per-character metadata for exactly this offline, peer-to-peer case.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-google-docs-split-brain",
    lectures: [33],
    tags: ["design-google-docs"],
    type: "scenario",
    prompt:
      "After a network partition between two collaboration servers heals, users of some documents report that their screens show different text that never converges. Logs show two servers both appended version 2,311 of the same document to the op log.",
    fields: [
      {
        label: "Cause",
        options: [
          "Two servers believed they owned the document and both sequenced operations",
          "The OT tie-break rule differs between browser versions",
          "Presence updates were written to the operation log",
        ],
        answer: "Two servers believed they owned the document and both sequenced operations",
      },
      {
        label: "Fix",
        options: [
          "Grant ownership as a lease with a fencing token and reject log writes that carry a stale token",
          "Increase the snapshot frequency so divergence is overwritten sooner",
          "Order operations by client timestamps instead of server arrival",
        ],
        answer: "Grant ownership as a lease with a fencing token and reject log writes that carry a stale token",
      },
    ],
    explanation:
      "The design depends on a single sequencer per document. Two owners produce two conflicting histories. A fenced lease ensures the old owner's writes are rejected once a new owner takes over.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "sd-design-google-docs-transform-rule",
    lectures: [33],
    tags: ["design-google-docs"],
    type: "mcq",
    prompt:
      "The document is \"abcde\" at version 0. The server first applies Alice's op: insert \"X\" at position 2. It then receives Bob's op, also based on version 0: delete 1 character at position 3 (the \"d\"). What does OT turn Bob's op into?",
    options: [
      "Delete 1 character at position 4",
      "Delete 1 character at position 3, unchanged, because Bob's op arrived second",
      "Delete 1 character at position 2",
      "Reject Bob's op and ask his client to reload the document",
    ],
    answer: "Delete 1 character at position 4",
    explanation:
      "Alice's insert landed before Bob's target, so the \"d\" moved one place right. Shifting the delete to position 4 removes the \"d\" as Bob intended, giving \"abXce\". Applying it unchanged deletes the wrong letter; rejecting it defeats real-time editing.",
    lessonAnchor: "deep-dives",
  },
  {
    id: "sd-design-google-docs-op-path",
    lectures: [33],
    tags: ["design-google-docs"],
    type: "order",
    prompt: "Put the life of one keystroke in order, from typing to other editors seeing it.",
    steps: [
      "Client applies the edit locally and adds it to its pending queue",
      "Client sends the op with its base version over the WebSocket",
      "Owning server transforms the op past concurrent ops and assigns the next version",
      "Server appends the op to the replicated log",
      "Server acks the sender and broadcasts the op to other editors",
    ],
    explanation:
      "Optimistic local apply keeps typing instant. The server orders and transforms, and it acks only after the op is durable, so an acknowledged edit survives a crash.",
    lessonAnchor: "high-level-design",
  },
];
