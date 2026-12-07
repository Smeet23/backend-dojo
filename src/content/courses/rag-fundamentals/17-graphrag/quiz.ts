import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-graphrag-extraction-call-count",
    lectures: [17],
    tags: ["graphrag"],
    type: "number",
    prompt:
      "A 3,000,000-token corpus is split into non-overlapping 1,200-token chunks. Entity extraction makes one LLM call per chunk plus one gleaning round per chunk. How many extraction calls does indexing make? Answer as a whole number.",
    answer: 5000,
    unit: "calls",
    explanation:
      "3,000,000 ÷ 1,200 = 2,500 chunks. Each chunk gets 1 extraction call plus 1 gleaning call, so 2,500 × 2 = 5,000. Entity summary and community report calls come on top of this.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-graphrag-choose-graph-or-lookup",
    lectures: [17],
    tags: ["graphrag"],
    type: "mcq",
    prompt:
      "A support assistant covers 50,000 help articles updated hourly. Most questions are single-fact lookups such as error codes. About 5% ask which team owns a service, and the service catalog already stores owners and dependencies. Which design fits best?",
    options: [
      "Full Microsoft GraphRAG, re-indexed every hour, with local search for every question",
      "Hybrid search with reranking, plus a tool that queries the service catalog for ownership and dependency questions",
      "GraphRAG global search over community reports for every question",
      "LightRAG over the help articles, used for all questions instead of hybrid search",
    ],
    answer: "Hybrid search with reranking, plus a tool that queries the service catalog for ownership and dependency questions",
    explanation:
      "Lookups dominate and the corpus changes hourly, so an LLM-extracted graph adds cost and staleness for little gain. The relationships already exist in a system of record, so a structured lookup gives exact answers with no extraction.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-graphrag-repair-an-incorrect-edge",
    lectures: [17],
    tags: ["graphrag"],
    type: "scenario",
    prompt:
      "An ownership query for the Export service returns only one of its three dependent integrations. The graph has separate nodes named \"Export service\", \"Exports API\" and \"export-svc\", each with one incoming uses edge.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "Entity resolution failed, so one service was split into three nodes",
          "Leiden put the three integrations in different communities, which hides edges from local search",
          "The extractor hallucinated two of the dependencies",
        ],
        answer: "Entity resolution failed, so one service was split into three nodes",
      },
      {
        label: "Best fix",
        options: [
          "Add an alias table or resolution step, merge the nodes, then re-run clustering and community reports",
          "Switch the query to global search so all communities are read",
          "Lower the chunk size so the extractor sees fewer names at once",
        ],
        answer: "Add an alias table or resolution step, merge the nodes, then re-run clustering and community reports",
      },
    ],
    explanation:
      "Exact-string entity matching turns name variants into separate nodes, so a walk from one node misses edges on the others. Merging them fixes the walk, and the communities and reports must be rebuilt because the graph changed.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-graphrag-pick-the-retrieval-scope",
    lectures: [17],
    tags: ["graphrag"],
    type: "mcq",
    prompt: "Why can GraphRAG global search answer \"What are the main themes across these 2,000 reports?\" when top-k vector search cannot?",
    options: [
      "It map-reduces over precomputed community reports that together summarize the whole corpus",
      "Graph traversal finds chunks that are more similar to the question than vector search does",
      "Leiden clusters chunks by embedding similarity, so each cluster is already a theme",
      "The graph stores every full document, so the LLM reads all the raw text at query time",
    ],
    answer: "It map-reduces over precomputed community reports that together summarize the whole corpus",
    explanation:
      "A themes question depends on all documents, not the few most similar chunks. Community reports cover the whole graph, so the map step sees everything in summarized form. Leiden clusters the entity graph by its edges, not by embeddings.",
    lessonAnchor: "what-it-means",
  },
  {
    id: "ragf-graphrag-order-the-indexing-pipeline",
    lectures: [17],
    tags: ["graphrag"],
    type: "order",
    prompt: "An interviewer asks you to walk through the GraphRAG pipeline. Put the steps in order, ending with a global search query.",
    steps: [
      "Split documents into text chunks",
      "Use an LLM to extract entities and relationships from each chunk",
      "Merge duplicate entities and summarize their descriptions",
      "Run hierarchical Leiden community detection on the entity graph",
      "Write an LLM report for each community at each level",
      "At query time, map the question over community reports, then reduce the scored partial answers",
    ],
    explanation:
      "Extraction builds the graph, summarization cleans up the nodes, Leiden groups them, and reports summarize each group. Global search then reads those reports in a map-reduce.",
    lessonAnchor: "under-the-hood",
  },
];
