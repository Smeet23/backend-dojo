import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-graphrag-follow-the-relationship",
    lectures: [17],
    tags: ["graphrag"],
    type: "mcq",
    prompt: "A graph has these relationships: Portal uses Export, Portal owned by Platform, and Digest owned by Messaging. Which team can you identify as owning a listed integration that uses Export?",
    options: [
      "Both teams, regardless of dependencies",
      "Messaging, because Digest has an owner",
      "Platform, by following Export to Portal and then following ownership",
      "The Export service, because it is the starting entity",
    ],
    answer: "Platform, by following Export to Portal and then following ownership",
    explanation: "The path through Portal establishes both the dependency and the owner. There is no supplied link from Digest to Export.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-graphrag-choose-graph-ready-questions",
    lectures: [17],
    tags: ["graphrag"],
    type: "multiple",
    prompt: "Which questions are strong candidates for graph-assisted retrieval?",
    options: [
      "Which integrations use a service and who owns each integration?",
      "Which teams share responsibility for related services across several documents?",
      "What is the exact meaning of a known error code on its dedicated page?",
      "What title appears at the top of one known article?",
    ],
    answers: [
      "Which integrations use a service and who owns each integration?",
      "Which teams share responsibility for related services across several documents?",
    ],
    explanation: "A graph helps when you need related facts across entities and documents. A focused passage lookup can handle the single-source cases.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "ragf-graphrag-trace-a-sourced-path",
    lectures: [17],
    tags: ["graphrag"],
    type: "order",
    prompt: "The graph and its source links already exist. Arrange a grounded answer to a service ownership question.",
    steps: [
      "Resolve the service name to its graph entity",
      "Follow dependency and ownership edges",
      "Read the source passages linked to the selected relationships",
      "Answer with the verified teams and references",
    ],
    explanation: "The graph helps find a path. The underlying sources establish that the relationships are accurate.",
    lessonAnchor: "example",
  },
  {
    id: "ragf-graphrag-repair-an-incorrect-edge",
    lectures: [17],
    tags: ["graphrag"],
    type: "scenario",
    prompt: "A new ownership document moves the Digest integration to another team. The graph still returns the previous team.",
    fields: [
      {
        label: "What needs updating?",
        options: [
          "The ownership relationship and its evidence link",
          "The embedding dimension for unrelated docs",
          "Only the wording of the customer’s question",
        ],
        answer: "The ownership relationship and its evidence link",
      },
      {
        label: "What should be retested?",
        options: [
          "Only title searches for other products",
          "Only how quickly the final response is displayed",
          "Questions that rely on the updated relationship",
        ],
        answer: "Questions that rely on the updated relationship",
      },
    ],
    explanation: "A stale edge can affect multiple queries. Refresh it and check paths that depend on it.",
    lessonAnchor: "where-it-shows-up",
  },
  {
    id: "ragf-graphrag-pick-the-retrieval-scope",
    lectures: [17],
    tags: ["graphrag"],
    type: "mcq",
    prompt: "One query asks who owns one named service. A second asks about broad patterns across hundreds of documents. What distinction helps choose a GraphRAG search mode?",
    options: [
      "The named service question should start by ignoring the service name",
      "Both queries require exactly one keyword hit",
      "The broad query can only be answered by retrieving the first alphabetical entity",
      "A local search can gather evidence around the named entity, while a global search can use collection-level summaries",
    ],
    answer: "A local search can gather evidence around the named entity, while a global search can use collection-level summaries",
    explanation: "Local and global approaches gather different scopes of evidence. Choose based on the question.",
    lessonAnchor: "what-it-means",
  },
];
