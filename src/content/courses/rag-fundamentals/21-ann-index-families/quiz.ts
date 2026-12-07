import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "ragf-ann-index-families-pq-memory",
    lectures: [21],
    tags: ["ann-index-families"],
    type: "number",
    prompt:
      "You store 100 million 1,536-dimension embeddings as product-quantization codes with m = 96 subvectors and 8-bit codes. How much memory do the PQ codes take, in GB (1 GB = 10^9 bytes)? Ignore IDs and index overhead, and round to the nearest whole GB.",
    answer: 10,
    unit: "GB",
    explanation:
      "Each vector is m × 1 byte = 96 bytes, so 100,000,000 × 96 = 9.6 × 10^9 bytes ≈ 10 GB. The same vectors in float32 would take 100M × 6,144 bytes ≈ 614 GB.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-ann-index-families-pick-for-billion",
    lectures: [21],
    tags: ["ann-index-families"],
    type: "mcq",
    prompt:
      "You must serve 1 billion 768-dim vectors at Recall@10 of at least 0.9 and p99 under 50 ms. Budget: a few servers with 128 GB RAM each and fast NVMe SSDs. Which design fits?",
    options: [
      "HNSW over float32 vectors, sharded across the servers",
      "IVF-PQ or DiskANN with compressed codes in RAM and full vectors on SSD for rescoring",
      "Flat exact search over float32 vectors, sharded across the servers",
      "HNSW over binary-quantized vectors with no rescoring step",
    ],
    answer: "IVF-PQ or DiskANN with compressed codes in RAM and full vectors on SSD for rescoring",
    explanation:
      "Float32 vectors alone are about 3 TB, far beyond a few 128 GB servers, so float32 HNSW or flat search does not fit, and flat would also be too slow. Binary codes without rescoring miss the recall target. Compressed codes in RAM plus SSD rescoring fit the budget.",
    lessonAnchor: "trade-offs",
  },
  {
    id: "ragf-ann-index-families-ivf-recall-drop",
    lectures: [21],
    tags: ["ann-index-families"],
    type: "scenario",
    prompt:
      "An IVF-PQ index was trained six months ago. Since then, the corpus doubled with a new product line. Recall@10 against flat search fell from 0.94 to 0.81 at the same nprobe. Logs show a few cells now hold 20× more vectors than the median cell.",
    fields: [
      {
        label: "Most likely cause",
        options: [
          "The centroids no longer match the data distribution, so cells are unbalanced",
          "The embedding model's similarity scores have become miscalibrated",
          "HNSW tombstones from deleted documents are blocking the search",
        ],
        answer: "The centroids no longer match the data distribution, so cells are unbalanced",
      },
      {
        label: "Next step",
        options: [
          "Retrain the k-means centroids and PQ codebooks on a current sample and rebuild",
          "Lower nprobe so fewer of the oversized cells are scanned",
          "Switch the distance metric from inner product to L2",
        ],
        answer: "Retrain the k-means centroids and PQ codebooks on a current sample and rebuild",
      },
    ],
    explanation:
      "IVF centroids and PQ codebooks are trained once. When the distribution shifts, new vectors pile into a few cells and their codes lose precision. Retraining on current data restores balance; lowering nprobe would cut recall further.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "ragf-ann-index-families-pq-mechanism",
    lectures: [21],
    tags: ["ann-index-families"],
    type: "mcq",
    prompt: "How does product quantization compute the distance from a query to a stored vector?",
    options: [
      "It sums per-subspace distances read from lookup tables built once per query",
      "It decompresses each stored vector to float32 and computes the full dot product",
      "It rounds every dimension to one byte and compares the bytes directly",
      "It compares only the IVF centroid IDs of the query and the stored vector",
    ],
    answer: "It sums per-subspace distances read from lookup tables built once per query",
    explanation:
      "For each subspace, the query's distances to all 256 centroids go into a table. A stored vector's distance is then m lookups and adds, with no decompression. Rounding each dimension to a byte is int8 scalar quantization, not PQ.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "ragf-ann-index-families-binary-rescoring",
    lectures: [21],
    tags: ["ann-index-families"],
    type: "multiple",
    prompt:
      "You switch a 1024-dim index to binary quantization to save 32× memory, and Recall@10 drops. Which steps are sound ways to recover recall?",
    options: [
      "Retrieve 4–10× more candidates from the binary index than you need",
      "Rescore those candidates with full-precision vectors kept on SSD or in cheaper storage",
      "Measure Recall@10 against a flat float32 baseline while tuning the oversampling factor",
      "Normalize the binary codes to unit length before comparing them",
      "Increase the chunk size so fewer vectors are stored",
    ],
    answers: [
      "Retrieve 4–10× more candidates from the binary index than you need",
      "Rescore those candidates with full-precision vectors kept on SSD or in cheaper storage",
      "Measure Recall@10 against a flat float32 baseline while tuning the oversampling factor",
    ],
    explanation:
      "Binary codes keep only the sign of each dimension, so they serve as a fast first pass. Oversample, then rescore with full vectors, and tune the factor against flat-search recall. Normalizing bit codes changes nothing, and bigger chunks change retrieval quality, not quantization error.",
    lessonAnchor: "under-the-hood",
  },
];
