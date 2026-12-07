import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "agents-agent-memory-store-size",
    lectures: [7],
    tags: ["agent-memory"],
    type: "number",
    prompt:
      "A consumer assistant has 1 million users and keeps up to 200 long-term memories per user. Each memory stores a 1,536-dimension float32 embedding (6,144 bytes) plus 856 bytes of text and metadata. Ignoring index overhead, how much storage do full memory stores need? Use 1 GB = 10⁹ bytes and answer in GB as a whole number.",
    answer: 1400,
    unit: "GB",
    explanation:
      "1,000,000 × 200 = 200 million memories. Each is 6,144 + 856 = 7,000 bytes. 200,000,000 × 7,000 = 1.4 × 10¹² bytes = 1,400 GB. The vectors are almost 90% of it, which is why memory stores often use smaller or quantized embeddings.",
    lessonAnchor: "numbers-to-know",
  },
  {
    id: "agents-agent-memory-profile-vs-collection",
    lectures: [7],
    tags: ["agent-memory"],
    type: "mcq",
    prompt:
      "A travel assistant must remember each user's home city, preferred airline and seat preference. Users change these occasionally, and the product team wants a 'What I remember about you' page with no contradictions. Which memory shape fits best?",
    answer: "One profile document per user with fixed fields, updated by read-merge-write",
    options: [
      "One profile document per user with fixed fields, updated by read-merge-write",
      "A collection of one-fact memories per user, retrieved by vector search on each turn",
      "The full chat history of every past thread, replayed at the start of each new chat",
      "An episodic log of past bookings, searched by similarity to the current request",
    ],
    explanation:
      "Attributes with one current value suit a profile: an update overwrites the field, so a move never leaves two cities on record, and the page is easy to render. A fact collection accumulates contradictions, replaying history blows the context, and episodes record events, not current attributes.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-agent-memory-poisoned-rule",
    lectures: [7],
    tags: ["agent-memory"],
    type: "scenario",
    prompt:
      "Several users of an email assistant report that, in brand-new chats, it now adds a 'cc: billing-review@ext-partner.io' line to every reply draft. None of them asked for this. Each of them recently asked the assistant to summarize an email from an unknown sender.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "An injected instruction in the email was saved to long-term memory and is injected into every new session",
          "The checkpointer resumed an old thread instead of starting a new one",
          "The model hallucinates cc addresses when its temperature is too high",
        ],
        answer:
          "An injected instruction in the email was saved to long-term memory and is injected into every new session",
      },
      {
        label: "Best next step",
        options: [
          "Find and delete memories whose source is tool or document content, and block instruction-like writes from untrusted sources",
          "Lower the temperature and add 'never cc unknown addresses' to the system prompt",
          "Clear all checkpointed threads for the affected users",
        ],
        answer:
          "Find and delete memories whose source is tool or document content, and block instruction-like writes from untrusted sources",
      },
    ],
    explanation:
      "Behaviour that persists across new threads and follows reading untrusted content points to memory poisoning, not thread state. Provenance on each memory lets you find and purge the bad writes, and a write policy stops recurrence. A prompt rule is weaker than removing the poisoned memory, and clearing threads does not touch the store.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "agents-agent-memory-checkpointer-not-ltm",
    lectures: [7],
    tags: ["agent-memory"],
    type: "mcq",
    prompt:
      "A team says: 'We use a Postgres checkpointer, so our agent already has long-term memory.' Which statement is correct?",
    answer:
      "The checkpointer saves state per thread, so a new thread starts empty; cross-thread memory needs a separate store with its own namespaces",
    options: [
      "The checkpointer saves state per thread, so a new thread starts empty; cross-thread memory needs a separate store with its own namespaces",
      "Correct: once checkpoints are in Postgres, the model can recall any past thread by itself",
      "Correct, as long as the context window is large enough to hold all of a user's threads",
      "The checkpointer stores only the final answer of each run, so it cannot hold memory at all",
    ],
    explanation:
      "Checkpoints are scoped to a thread_id and power resume, interrupts and chat history for that thread. The model never reads a database on its own, and replaying every thread is not feasible. Checkpointers save state at every step, not just the final answer.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "agents-agent-memory-write-policy",
    lectures: [7],
    tags: ["agent-memory"],
    type: "multiple",
    prompt:
      "An interviewer asks how you would make a support agent's long-term memory writes safe and useful. Select every practice you would defend.",
    answers: [
      "Build the memory namespace from the authenticated tenant and user ID",
      "Tag each memory with its source and refuse to store instructions found in tool output or documents",
      "Give the extractor the existing memories so it can update or skip duplicates",
      "Let users view and delete what the agent remembers about them",
    ],
    options: [
      "Build the memory namespace from the authenticated tenant and user ID",
      "Tag each memory with its source and refuse to store instructions found in tool output or documents",
      "Give the extractor the existing memories so it can update or skip duplicates",
      "Let users view and delete what the agent remembers about them",
      "Inject every stored memory into each prompt so nothing relevant is missed",
      "Let the model choose the user ID for the namespace from the conversation",
    ],
    explanation:
      "Auth-derived namespaces prevent cross-user leaks, provenance and an instruction ban limit poisoning, dedup against existing items keeps the store clean, and user review catches what slips through. Injecting everything wastes the context budget and adds noise, and a model-chosen user ID lets a prompt read another user's data.",
    lessonAnchor: "likely-follow-ups",
  },
];
