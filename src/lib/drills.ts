/** Practical AI-engineer coding drills, modeled on problems reported from real interview loops. Python, 45 minutes each. */

export type Drill = {
  id: string;
  title: string;
  minutes: number;
  /** Where the problem shape comes from, as reported (not a confirmed question bank). */
  seenAt: string;
  prompt: string;
  signature: string;
  /** Test cases to run yourself; also given to the reviewer. */
  tests: string;
  /** What interviewers probe after it works. */
  followUps: string[];
  lesson?: { label: string; href: string };
};

export const DRILLS: Drill[] = [
  {
    id: "top-k-cosine",
    title: "Top-k retrieval with cosine similarity",
    minutes: 30,
    seenAt: "GenAI / applied-ML screens",
    prompt:
      "Given a query embedding and a matrix of document embeddings, return the indices of the k most similar documents by cosine similarity, best first. Use NumPy, no loops over documents. Handle zero vectors without dividing by zero.",
    signature: "def top_k(query: np.ndarray, docs: np.ndarray, k: int) -> list[int]:",
    tests: `docs = np.array([[1, 0], [0, 1], [1, 1], [0, 0]], dtype=float)
assert top_k(np.array([1.0, 0.1]), docs, 2) == [0, 2]
assert top_k(np.array([0.0, 1.0]), docs, 1) == [1]
assert len(top_k(np.array([1.0, 1.0]), docs, 10)) == 4   # k larger than n`,
    followUps: [
      "Why argpartition before sorting, and what is its complexity?",
      "If the embeddings are pre-normalized, what simplifies?",
      "How does this change at 50M documents? (ANN index, HNSW)",
    ],
    lesson: { label: "Vector search and ANN", href: "/courses/rag-fundamentals" },
  },
  {
    id: "chunker",
    title: "Document chunker with overlap",
    minutes: 30,
    seenAt: "RAG-focused loops",
    prompt:
      "Split text into chunks of at most max_tokens tokens with overlap tokens shared between neighbours. Treat whitespace-separated words as tokens. Prefer to break at sentence ends ('.', '?', '!') when one falls in the last 20% of a chunk. Return the chunks with their start word index.",
    signature: "def chunk(text: str, max_tokens: int, overlap: int) -> list[tuple[int, str]]:",
    tests: `words = " ".join(f"w{i}" for i in range(25))
out = chunk(words, 10, 2)
assert [s for s, _ in out] == [0, 8, 16]
assert all(len(c.split()) <= 10 for _, c in out)
assert chunk("", 10, 2) == []
# overlap >= max_tokens must raise ValueError`,
    followUps: ["How do you count real tokens instead of words?", "How do you chunk a table or code block?", "How does chunk size affect recall and cost?"],
    lesson: { label: "Chunking", href: "/courses/rag-fundamentals" },
  },
  {
    id: "dedupe-embeddings",
    title: "Near-duplicate removal with embeddings",
    minutes: 35,
    seenAt: "Data-pipeline / RAG ingestion questions",
    prompt:
      "Given n embeddings and a threshold, return indices of a subset with no two items at cosine similarity >= threshold, keeping the earliest item of each near-duplicate group. Start with the O(n²) version, then say how you'd scale it.",
    signature: "def dedupe(embs: np.ndarray, threshold: float) -> list[int]:",
    tests: `e = np.array([[1, 0], [0.99, 0.01], [0, 1], [0.01, 1]], dtype=float)
assert dedupe(e, 0.98) == [0, 2]
assert dedupe(e, 0.99999) == [0, 1, 2, 3]   # the near pairs are at ~0.99995`,
    followUps: ["How would you do this for 10M items? (ANN, MinHash/LSH for text)", "Exact-hash dedup first: why?", "What threshold, and how do you pick it?"],
  },
  {
    id: "flaky-llm-wrapper",
    title: "Resilient LLM client wrapper",
    minutes: 45,
    seenAt: "GenAI engineer screens (reported)",
    prompt:
      "Wrap a flaky call_llm(prompt) -> str that sometimes raises RateLimitError (with an optional retry_after seconds) or TimeoutError. Retry up to max_attempts with exponential backoff and full jitter, honour retry_after, never retry other exceptions, and stop when a total time budget is spent. Inject sleep and clock so it is testable.",
    signature: "def call_with_retries(call_llm, prompt, max_attempts=4, base=0.5, cap=8.0, budget=20.0, sleep=time.sleep, now=time.monotonic) -> str:",
    tests: `# 1) succeeds on 3rd try -> returns text, slept twice
# 2) ValueError -> raised immediately, no sleep
# 3) retry_after=5 -> sleeps >= 5 for that attempt
# 4) budget exhausted -> raises the last error without sleeping past the budget`,
    followUps: ["Why full jitter rather than plain exponential backoff?", "Where do you add a circuit breaker or a fallback model?", "How do you make retries safe for a tool that has side effects?"],
    lesson: { label: "Provider rate limits and retries", href: "/courses/shipping-llm-apps/provider-rate-limits-and-retries" },
  },
  {
    id: "async-timeouts",
    title: "Async fan-out with timeouts",
    minutes: 40,
    seenAt: "Agent-platform startups (reported)",
    prompt:
      "Given a list of async fetchers, run them concurrently with at most `limit` in flight, give each a per-call timeout, and return results in input order with an error marker for failures and timeouts. One failure must not cancel the others.",
    signature: "async def gather_limited(fetchers: list[Callable[[], Awaitable[T]]], limit: int, timeout: float) -> list[T | Exception]:",
    tests: `# fast ok, slow (timeout), raising -> [value, TimeoutError, the exception]
# with limit=2 and 6 tasks of 0.1s each, total time ~0.3s`,
    followUps: ["Semaphore vs a worker pool: when does each fit?", "How do you propagate cancellation when the client disconnects?", "How would this run parallel tool calls in an agent?"],
  },
  {
    id: "kv-transactions",
    title: "In-memory KV store with transactions",
    minutes: 45,
    seenAt: "Frontier-lab and AI-startup coding rounds (reported)",
    prompt:
      "Implement get, set, delete, begin, commit and rollback. Transactions nest; rollback undoes only the innermost open transaction; commit applies all open transactions. get must see uncommitted writes of open transactions. Aim for O(1) get/set outside transactions.",
    signature: "class KV:\n    def get(self, key) -> str | None: ...\n    def set(self, key, value): ...\n    def delete(self, key): ...\n    def begin(self): ...\n    def commit(self): ...\n    def rollback(self): ...",
    tests: `kv = KV(); kv.set("a", "1"); kv.begin(); kv.set("a", "2"); kv.begin(); kv.delete("a")
assert kv.get("a") is None; kv.rollback(); assert kv.get("a") == "2"
kv.rollback(); assert kv.get("a") == "1"
# rollback with no open transaction raises`,
    followUps: ["What does each operation cost with deep nesting?", "How would you add TTLs?", "How would you make it thread-safe, and what isolation level is this?"],
  },
  {
    id: "credits-manager",
    title: "Credits / quota manager",
    minutes: 45,
    seenAt: "AI API company coding rounds (reported)",
    prompt:
      "Track per-user credit grants that each have an amount and an expiry time. spend(user, amount, at) spends from the grants expiring soonest first and fails without partial spending if there aren't enough unexpired credits. balance(user, at) returns unexpired credits. Times are integers.",
    signature: "class Credits:\n    def grant(self, user, amount, expires_at): ...\n    def spend(self, user, amount, at) -> bool: ...\n    def balance(self, user, at) -> int: ...",
    tests: `c = Credits(); c.grant("u", 10, 100); c.grant("u", 5, 50)
assert c.spend("u", 7, 10) and c.balance("u", 10) == 8   # 5 from the t=50 grant first
assert c.balance("u", 60) == 8
assert not c.spend("u", 9, 60) and c.balance("u", 60) == 8`,
    followUps: ["Grants can arrive out of time order: what changes?", "How would you persist this so a crash mid-spend is safe?", "How do you meter token usage into it from a streaming response?"],
  },
  {
    id: "token-bucket",
    title: "Token-bucket rate limiter",
    minutes: 30,
    seenAt: "Backend and LLM-gateway rounds",
    prompt:
      "Implement a per-key token bucket with capacity and refill rate (tokens/second). allow(key, cost=1, now) returns whether the request may proceed. Refill lazily on each call; no background threads.",
    signature: "class TokenBucket:\n    def __init__(self, capacity: float, rate: float): ...\n    def allow(self, key: str, cost: float = 1, now: float | None = None) -> bool: ...",
    tests: `tb = TokenBucket(capacity=2, rate=1)
assert tb.allow("k", now=0) and tb.allow("k", now=0) and not tb.allow("k", now=0)
assert tb.allow("k", now=1.0)
assert tb.allow("other", now=0)   # keys are independent
assert not tb.allow("k", cost=5, now=100)   # cost above capacity never passes`,
    followUps: ["How do you share this across 20 API servers? (Redis + Lua)", "Token bucket vs sliding window: which for an LLM API, and why?", "How do you limit by tokens per minute instead of requests?"],
    lesson: { label: "Rate limiting", href: "/courses/system-design-interviews/rate-limiting" },
  },
  {
    id: "lru-cache",
    title: "LRU cache with TTL",
    minutes: 30,
    seenAt: "Common across backend loops",
    prompt: "Implement an LRU cache with O(1) get and put, a capacity, and an optional per-entry TTL. An entry put at time t with ttl expires at t + ttl; expired entries behave as missing.",
    signature: "class LRU:\n    def __init__(self, capacity: int): ...\n    def get(self, key, now: float) -> object | None: ...\n    def put(self, key, value, now: float, ttl: float | None = None): ...",
    tests: `c = LRU(2); c.put("a", 1, 0); c.put("b", 2, 0); c.get("a", 0); c.put("c", 3, 0)
assert c.get("b", 0) is None and c.get("a", 0) == 1
c.put("t", 9, 0, ttl=5); assert c.get("t", 4) == 9 and c.get("t", 5) is None`,
    followUps: ["OrderedDict vs your own linked list: what does the interviewer want to see?", "How would you cache LLM responses with this, and what is the key?", "LRU vs LFU for a semantic cache?"],
    lesson: { label: "Caching LLM apps", href: "/courses/shipping-llm-apps/caching-llm-apps" },
  },
  {
    id: "bm25",
    title: "BM25 scorer",
    minutes: 40,
    seenAt: "Search and RAG loops",
    prompt:
      "Index a list of documents (lowercased, whitespace-tokenized). score(query) returns BM25 scores for every document with k1=1.5, b=0.75 and idf = ln((N - df + 0.5) / (df + 0.5) + 1). search(query, k) returns the top-k document indices.",
    signature: "class BM25:\n    def __init__(self, docs: list[str], k1: float = 1.5, b: float = 0.75): ...\n    def score(self, query: str) -> list[float]: ...\n    def search(self, query: str, k: int) -> list[int]: ...",
    tests: `bm = BM25(["the cat sat", "the dog sat", "cat cat cat"])
assert bm.search("cat", 1) == [2]
assert bm.score("zebra") == [0.0, 0.0, 0.0]
assert bm.search("dog", 1) == [1]`,
    followUps: ["What do k1 and b control?", "Why combine BM25 with dense retrieval, and how? (RRF)", "How would you index 10M documents? (inverted index)"],
    lesson: { label: "Hybrid search", href: "/courses/rag-fundamentals" },
  },
  {
    id: "tool-orchestrator",
    title: "Tool-use orchestrator",
    minutes: 45,
    seenAt: "Frontier-lab coding rounds (reported)",
    prompt:
      "Write the agent loop. model(messages, tools) returns either {'text': ...} or {'tool_calls': [{'id', 'name', 'args'}]}. Execute each tool call from a registry, append results as tool messages (errors as tool messages too, not exceptions), and loop until the model returns text. Stop after max_steps, and detect the same call repeated 3 times in a row.",
    signature: "def run_agent(model, tools: dict[str, Callable], user_msg: str, max_steps: int = 10) -> str:",
    tests: `# fake model: step 1 calls add(2,3), step 2 returns "5" -> "5"
# unknown tool name -> error message fed back, loop continues
# model always calls the same tool -> stops with a loop-detected result
# max_steps reached -> returns a clear failure, never hangs`,
    followUps: ["How would you run independent tool calls in parallel?", "Where does human approval go for a tool with side effects?", "How do you keep the context from growing without bound?"],
    lesson: { label: "The agent loop", href: "/courses/agents-mcp/the-agent-loop" },
  },
  {
    id: "sampling-attention",
    title: "Stretch: sampling and attention in NumPy",
    minutes: 45,
    seenAt: "Research-engineer and LLM-internals screens",
    prompt:
      "Part 1: given logits, implement temperature, top-k and top-p (nucleus) sampling with a seeded RNG. Part 2: implement scaled dot-product attention with a causal mask, then multi-head attention given Wq, Wk, Wv, Wo and n_heads.",
    signature: "def sample(logits, temperature=1.0, top_k=None, top_p=None, rng=None) -> int:\ndef mha(x, Wq, Wk, Wv, Wo, n_heads, causal=True) -> np.ndarray:",
    tests: `# temperature -> 0 behaves like argmax
# top_k=1 always returns argmax; top_p keeps the smallest set with mass >= p
# mha output shape == x.shape; with causal=True, changing x[t+1:] doesn't change output[t]`,
    followUps: ["Why subtract the max before softmax?", "Why divide by √d_k?", "Where does the KV cache plug into this?"],
    lesson: { label: "Sampling and attention", href: "/courses/llm-fundamentals" },
  },
];

export function getDrill(id: string): Drill | undefined {
  return DRILLS.find((d) => d.id === id);
}
