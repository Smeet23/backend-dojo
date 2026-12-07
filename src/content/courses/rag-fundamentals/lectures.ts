import type { Course, Lecture } from "@/lib/types";

export const course: Course = {
  id: "rag-fundamentals",
  track: "ai",
  title: "RAG Fundamentals",
  summary: "Interview-ready retrieval-augmented generation: embeddings, chunking, vector indexes, hybrid search, reranking, evaluation, debugging and end-to-end system design.",
};

export const lectures: Lecture[] = [
  { id: 1, slug: "embeddings", title: "Embeddings", summary: "Find related passages even when customers use different words.", minutes: 8, available: true },
  { id: 2, slug: "cosine-similarity", title: "Cosine similarity", summary: "Compare vector direction and read similarity and distance scores correctly.", minutes: 7, available: true },
  { id: 3, slug: "chunking-strategies", title: "Chunking strategies", summary: "Choose passage boundaries that preserve the facts a question needs.", minutes: 8, available: true },
  { id: 4, slug: "vector-databases", title: "Vector databases", summary: "Store passages and vectors, retrieve nearby candidates, and keep the index current.", minutes: 9, available: true },
  { id: 5, slug: "pgvector", title: "pgvector", summary: "Add nearest-neighbor search to PostgreSQL and combine it with SQL filters.", minutes: 8, available: true },
  { id: 6, slug: "hnsw-indexes", title: "HNSW indexes", summary: "Understand approximate graph search and measure its speed and coverage.", minutes: 9, available: true },
  { id: 7, slug: "metadata-filtering", title: "Metadata filtering", summary: "Keep search results eligible for the requester, language, and product version.", minutes: 8, available: true },
  { id: 8, slug: "bm25-keyword-search", title: "BM25 keyword search", summary: "Rank distinctive matching terms and keep exact identifiers searchable.", minutes: 8, available: true },
  { id: 9, slug: "hybrid-search", title: "Hybrid search", summary: "Combine keyword and vector results using their ranks.", minutes: 7, available: true },
  { id: 10, slug: "reranking", title: "Reranking", summary: "Move stronger evidence above merely related passages.", minutes: 8, available: true },
  { id: 11, slug: "query-rewriting", title: "Query rewriting", summary: "Turn conversational wording into a search query without losing intent.", minutes: 8, available: true },
  { id: 12, slug: "hyde", title: "HyDE", summary: "Search using a hypothetical passage while grounding answers in real sources.", minutes: 8, available: true },
  { id: 13, slug: "contextual-retrieval", title: "Contextual retrieval", summary: "Help isolated chunks retain the subject and section they belong to.", minutes: 8, available: true },
  { id: 14, slug: "parent-child-chunking", title: "Parent-child chunking", summary: "Match a small passage and return enough surrounding text to answer.", minutes: 8, available: true },
  { id: 15, slug: "document-parsing", title: "Document parsing", summary: "Preserve facts, structure, and source locations when extracting documents.", minutes: 8, available: true },
  { id: 16, slug: "citations", title: "Citations", summary: "Tie specific claims to source passages readers can open and verify.", minutes: 8, available: true },
  { id: 17, slug: "graphrag", title: "GraphRAG", summary: "Retrieve connected evidence across entities, relationships, and source documents.", optional: true, minutes: 8, available: true },
  { id: 18, slug: "agentic-rag", title: "Agentic RAG", summary: "Make a bounded retrieval decision when the first search leaves evidence gaps.", minutes: 13, available: true },
  { id: 19, slug: "recall-at-k", title: "Recall@k", summary: "Measure how much labeled evidence appears in the results you actually use.", minutes: 8, available: true },
  { id: 20, slug: "mrr-and-ndcg", title: "MRR and nDCG", summary: "Evaluate first-hit position and the ordering of graded evidence.", minutes: 8, available: true },
  { id: 21, slug: "ann-index-families", title: "ANN index families", summary: "Flat, IVF, product quantization, HNSW and DiskANN: what each trades between recall, memory and speed.", minutes: 9, available: true },
  { id: 22, slug: "long-context-vs-rag-and-caching", title: "Long context vs RAG, and caching", summary: "When to stuff the context instead of retrieving, and how embedding and answer caches cut cost.", minutes: 9, available: true },
  { id: 23, slug: "evaluating-rag-answers", title: "Evaluating RAG answers", summary: "Faithfulness, answer relevance, context precision and recall, and how to trust an LLM judge.", minutes: 8, available: true },
  { id: 24, slug: "debugging-rag", title: "Debugging a wrong RAG answer", summary: "Trace a bad answer stage by stage, from parsing to generation, and find where it broke.", minutes: 13, available: true },
  { id: 25, slug: "rag-system-design", title: "Design RAG over 10M documents", summary: "The capstone system design question: sizing, index choice, retrieval stages, latency budget, cost and evaluation.", minutes: 9, available: true },
  { id: 26, slug: "index-freshness-and-incremental-ingestion", title: "Index freshness and incremental ingestion", summary: "Keep the index current: change capture, upserts, deletes and re-embedding migrations.", minutes: 9, available: true },
  { id: 27, slug: "context-assembly", title: "Context assembly", summary: "Order, deduplicate and diversify retrieved chunks within a token budget.", minutes: 9, available: true },
  { id: 28, slug: "permission-aware-retrieval", title: "Permission-aware retrieval", summary: "Document ACLs, tenant isolation and filtering before vs after vector search.", minutes: 9, available: true },
];
