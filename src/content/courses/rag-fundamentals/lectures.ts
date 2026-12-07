import type { Course, Lecture } from "@/lib/types";

export const course: Course = {
  id: "rag-fundamentals",
  title: "RAG Fundamentals",
  summary: "Twenty introductory lessons on finding useful evidence, grounding answers in sources, and evaluating retrieval.",
};

export const lectures: Lecture[] = [
  { id: 1, slug: "embeddings", title: "Embeddings", summary: "Find related passages even when customers use different words.", minutes: 2, available: true },
  { id: 2, slug: "cosine-similarity", title: "Cosine similarity", summary: "Compare vector direction and read similarity and distance scores correctly.", minutes: 2, available: true },
  { id: 3, slug: "chunking-strategies", title: "Chunking strategies", summary: "Choose passage boundaries that preserve the facts a question needs.", minutes: 2, available: true },
  { id: 4, slug: "vector-databases", title: "Vector databases", summary: "Store passages and vectors, retrieve nearby candidates, and keep the index current.", minutes: 2, available: true },
  { id: 5, slug: "pgvector", title: "pgvector", summary: "Add nearest-neighbor search to PostgreSQL and combine it with SQL filters.", minutes: 2, available: true },
  { id: 6, slug: "hnsw-indexes", title: "HNSW indexes", summary: "Understand approximate graph search and measure its speed and coverage.", minutes: 2, available: true },
  { id: 7, slug: "metadata-filtering", title: "Metadata filtering", summary: "Keep search results eligible for the requester, language, and product version.", minutes: 2, available: true },
  { id: 8, slug: "bm25-keyword-search", title: "BM25 keyword search", summary: "Rank distinctive matching terms and keep exact identifiers searchable.", minutes: 2, available: true },
  { id: 9, slug: "hybrid-search", title: "Hybrid search", summary: "Combine keyword and vector results using their ranks.", minutes: 2, available: true },
  { id: 10, slug: "reranking", title: "Reranking", summary: "Move stronger evidence above merely related passages.", minutes: 2, available: true },
  { id: 11, slug: "query-rewriting", title: "Query rewriting", summary: "Turn conversational wording into a search query without losing intent.", minutes: 2, available: true },
  { id: 12, slug: "hyde", title: "HyDE", summary: "Search using a hypothetical passage while grounding answers in real sources.", minutes: 2, available: true },
  { id: 13, slug: "contextual-retrieval", title: "Contextual retrieval", summary: "Help isolated chunks retain the subject and section they belong to.", minutes: 2, available: true },
  { id: 14, slug: "parent-child-chunking", title: "Parent-child chunking", summary: "Match a small passage and return enough surrounding text to answer.", minutes: 2, available: true },
  { id: 15, slug: "document-parsing", title: "Document parsing", summary: "Preserve facts, structure, and source locations when extracting documents.", minutes: 2, available: true },
  { id: 16, slug: "citations", title: "Citations", summary: "Tie specific claims to source passages readers can open and verify.", minutes: 2, available: true },
  { id: 17, slug: "graphrag", title: "GraphRAG", summary: "Retrieve connected evidence across entities, relationships, and source documents.", minutes: 2, available: true },
  { id: 18, slug: "agentic-rag", title: "Agentic RAG", summary: "Make a bounded retrieval decision when the first search leaves evidence gaps.", minutes: 2, available: true },
  { id: 19, slug: "recall-at-k", title: "Recall@k", summary: "Measure how much labeled evidence appears in the results you actually use.", minutes: 2, available: true },
  { id: 20, slug: "mrr-and-ndcg", title: "MRR and nDCG", summary: "Evaluate first-hit position and the ordering of graded evidence.", minutes: 2, available: true },
];
