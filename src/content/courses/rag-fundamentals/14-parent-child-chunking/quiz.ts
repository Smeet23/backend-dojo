import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-parent-child-chunking-budget-estimate",
    lectures: [14],
    tags: ["parent-child-chunking"],
    type: "number",
    prompt:
      "You retrieve the top 30 children (128 tokens each). After grouping by parent ID they map to 9 distinct parents, each 2,048 tokens. You send every distinct parent once and nothing else. How many tokens of parent text go into the prompt? Answer as a whole number of tokens.",
    answer: 18432,
    unit: "tokens",
    explanation:
      "Context = distinct parents × parent size = 9 × 2,048 = 18,432 tokens, nearly 5× the 3,840 tokens of child text. Budget by distinct parents, not by k.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-parent-child-chunking-pick-a-variant",
    lectures: [14],
    tags: ["parent-child-chunking"],
    type: "mcq",
    prompt:
      "Your corpus is long technical manuals with nested headings. Some questions are answered by one paragraph; others need a whole subsection. You want the returned context size to adapt to how many related hits come back. Which variant fits best?",
    options: [
      "Auto-merging retrieval over a heading-based hierarchy",
      "Sentence-window retrieval with a fixed window of 3 sentences",
      "One chunk size of 2,048 tokens with 20% overlap",
      "Parent document retriever that always returns the full manual",
    ],
    answer: "Auto-merging retrieval over a heading-based hierarchy",
    explanation:
      "Auto-merging returns small leaves when hits are scattered and replaces them with their parent once enough siblings match, so context size follows hit density. A fixed window or fixed parent cannot adapt.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-parent-child-chunking-repair-overly-large-parents",
    lectures: [14],
    tags: ["parent-child-chunking"],
    type: "scenario",
    prompt:
      "After switching to parent-child retrieval, recall@20 on children is 0.93, but answer correctness dropped. Median prompt size went from 3,000 to 26,000 tokens, and traces show the same section repeated three times in some prompts.",
    fields: [
      {
        label: "What is the main cause?",
        options: [
          "Parents are not deduplicated or capped, so the prompt is bloated with repeats",
          "Child chunks are too small to be retrieved reliably",
          "The embedding model truncates parents longer than its max input",
        ],
        answer: "Parents are not deduplicated or capped, so the prompt is bloated with repeats",
      },
      {
        label: "What should you do next?",
        options: [
          "Dedupe by parent ID, rank parents by best child score, and cap at a few parents",
          "Increase k so more children support each answer",
          "Embed the parents too and search them directly",
        ],
        answer: "Dedupe by parent ID, rank parents by best child score, and cap at a few parents",
      },
    ],
    explanation:
      "High child recall shows retrieval is fine. The prompt grew because each child pulled its parent separately; dedupe and a parent cap restore a sane budget.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-parent-child-chunking-where-parents-live",
    lectures: [14],
    tags: ["parent-child-chunking"],
    type: "mcq",
    prompt: "In a parent document retriever, why are parents usually kept in a key-value or document store rather than embedded in the vector index?",
    options: [
      "Parents are only fetched by ID after child search, so embedding them wastes compute and index space",
      "Vector indexes cannot store any text, only vectors",
      "Embedding parents would make child embeddings less precise because they share an index",
      "Parents must be re-embedded at query time, which a key-value store makes faster",
    ],
    answer: "Parents are only fetched by ID after child search, so embedding them wastes compute and index space",
    explanation:
      "Search happens on children; the parent is a point lookup by parent_id. Many vector stores do hold payload text, but large parents bloat the index and some stores cap payload size.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-parent-child-chunking-prepare-an-expanded-result",
    lectures: [14],
    tags: ["parent-child-chunking"],
    type: "multiple",
    prompt: "An interviewer asks what must stay correct in production when you expand child hits to parents. Which are real concerns?",
    options: [
      "Access control is enforced on the parent fetch, not only on the child vector filter",
      "Children are deleted by document ID on reindex so none point at removed parents",
      "Matched child spans are kept so citations point at the exact sentence",
      "Every child must have exactly the same token count as its siblings",
      "Parents must be embedded with the same model as children to stay consistent",
    ],
    answers: [
      "Access control is enforced on the parent fetch, not only on the child vector filter",
      "Children are deleted by document ID on reindex so none point at removed parents",
      "Matched child spans are kept so citations point at the exact sentence",
    ],
    explanation:
      "Parents can contain restricted text, stale children can orphan, and citations need the precise span. Equal child lengths are unnecessary, and parents are not embedded at all.",
    lessonAnchor: "failure-modes",
  },
];
