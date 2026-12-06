// "RAG & Vector Search" course data, loaded by course.html?c=rag.
(window.PYML_DATA = window.PYML_DATA || {}).rag = {
    runtime: "python",
    offline: "This code needs packages or API keys that can't run in the browser. Copy it to your machine or Google Colab.",
    hero: {
        h: "Retrieval-augmented generation, from cosine similarity to production search",
        p: "Build embeddings and vector search from scratch with NumPy, then learn chunking, hybrid search, reranking, ANN indexes, evaluation and the production concerns senior engineers are asked about."
    },
    band: {h: "Build it from first principles", p: "Every core piece — similarity, TF-IDF search, chunking, IVF indexes, BM25, rank fusion, retrieval metrics — runs in your browser with NumPy and scikit-learn."},
    M: [
        {
            id: "rage", t: "Embeddings & Similarity", d: "Vectors that capture meaning, similarity measures and your first search engine.", L: [
                {
                    id: "emb", t: "What embeddings are", m: 25, b: `<p>An <b>embedding</b> maps text (or images, code…) to a vector of numbers so that <b>similar meaning → nearby vectors</b>. A model trained on huge amounts of text learns this mapping.</p><ul><li><b>Cosine similarity</b> = angle between vectors: <code>a·b / (|a||b|)</code>, from −1 to 1. If vectors are normalized to length 1, cosine = dot product (fast).</li><li>Euclidean distance and dot product are the other common metrics — use whatever the embedding model was trained for.</li><li>Typical dimensions: 256–3072. More dimensions = more storage and slower search, not always better quality.</li><li>Embeddings power semantic search, RAG, clustering, deduplication, recommendations and classification.</li></ul>`,
                    c: `import numpy as np

# Toy 4-d "embeddings" (real models output hundreds of dimensions learned from data)
E = {
    "king":  [0.9, 0.8, 0.1, 0.0],
    "queen": [0.9, 0.1, 0.8, 0.0],
    "man":   [0.1, 0.9, 0.1, 0.0],
    "woman": [0.1, 0.1, 0.9, 0.0],
    "pizza": [0.0, 0.1, 0.1, 0.95],
}
V = {w: np.array(v) for w, v in E.items()}

def cos(a, b):
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))

for w in ["queen", "man", "pizza"]:
    print(f"king vs {w:6}: {cos(V['king'], V[w]):.3f}")

target = V["king"] - V["man"] + V["woman"]
print("king - man + woman ≈", max((w for w in V if w != "king"), key=lambda w: cos(target, V[w])))

# Normalize once, then cosine similarity is just a matrix-vector product
M = np.array(list(V.values()))
M = M / np.linalg.norm(M, axis=1, keepdims=True)
print(dict(zip(V, (M @ M[0]).round(3))))`,
                    k: "Write <code>cosine_top_k(query, matrix, k)</code> using NumPy: <code>matrix</code> is an (n, d) array of document vectors (not normalized), <code>query</code> a (d,) vector. Return a list of the indices of the <code>k</code> most similar rows by cosine similarity, most similar first.",
                    s: `import numpy as np

def cosine_top_k(query, matrix, k):
    m = matrix / np.linalg.norm(matrix, axis=1, keepdims=True)
    q = query / np.linalg.norm(query)
    scores = m @ q
    return [int(i) for i in np.argsort(-scores)[:k]]`, ch: `import numpy as np
M = np.array([[1, 0], [0, 1], [10, 1], [-1, 0], [1, 1]], dtype=float)
assert cosine_top_k(np.array([1.0, 0.0]), M, 2) == [0, 2], "row 2 is long but points almost the same way; cosine ignores length"
assert cosine_top_k(np.array([0.0, 5.0]), M, 1) == [1]
assert cosine_top_k(np.array([1.0, 1.0]), M, 3)[0] == 4
assert all(isinstance(i, int) for i in cosine_top_k(np.array([1.0, 0.0]), M, 3)), "return plain ints"`
                },
                {
                    id: "tfidf", t: "Your first search engine (TF-IDF)", m: 25, b: `<p>Before neural embeddings, search used <b>sparse</b> vectors: one dimension per word. <b>TF-IDF</b> weights a word by how often it appears in a document (TF) and how rare it is across all documents (IDF). It's fast, explainable and still a strong baseline — and its cousin <b>BM25</b> powers most keyword search engines.</p><ul><li>Sparse/keyword search excels at exact terms: error codes, product names, IDs, rare jargon.</li><li>Dense/semantic search excels at meaning and paraphrases ("reset password" ≈ "forgot my login").</li><li>Production systems usually combine both (<b>hybrid search</b>, module 3).</li></ul>`,
                    c: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = [
    "How to reset your password from the login page",
    "Billing: invoices are emailed on the first of each month",
    "Error E401 means your API key is invalid or expired",
    "Upgrade your plan to get more storage and projects",
    "Change the email address on your account settings page",
]
vec = TfidfVectorizer(stop_words="english")
X = vec.fit_transform(docs)
print("vocabulary size:", len(vec.vocabulary_))

for q in ["forgot password", "what does E401 mean", "more storage"]:
    scores = cosine_similarity(vec.transform([q]), X)[0]
    best = scores.argsort()[::-1][:2]
    print(q, "->", [(docs[i][:40], round(float(scores[i]), 2)) for i in best])`,
                    k: "Write <code>search(query, docs, k)</code> that fits a <code>TfidfVectorizer</code> on <code>docs</code> and returns the indices (plain ints) of the top <code>k</code> documents by cosine similarity to the query, best first.",
                    s: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def search(query, docs, k):
    vec = TfidfVectorizer()
    X = vec.fit_transform(docs)
    scores = cosine_similarity(vec.transform([query]), X)[0]
    return [int(i) for i in scores.argsort()[::-1][:k]]`, ch: `docs = ["python list comprehension tutorial", "java streams and lambdas", "cooking pasta at home",
        "python pandas dataframe guide", "spring boot rest api"]
assert search("python pandas", docs, 1) == [3], "pandas doc should rank first"
assert set(search("python", docs, 2)) == {0, 3}
assert search("spring rest api", docs, 1) == [4]
assert len(search("java", docs, 3)) == 3`
                },
                {
                    id: "embmodels", t: "Embedding models in practice", m: 20, run: false, b: `<ul><li><b>Choosing a model</b>: start from public benchmarks (MTEB) but decide with <b>your own</b> labeled queries — measure recall@k. Consider language coverage, domain, max input length, dimension, cost and whether you can self-host.</li><li>Options: hosted APIs (Voyage AI — recommended in Anthropic's docs, since Claude itself doesn't produce embeddings — OpenAI, Cohere, Google) or open-source models via <code>sentence-transformers</code> (BGE, E5, GTE families).</li><li>Many models are <b>asymmetric</b>: embed queries and documents differently (an <code>input_type</code> parameter or a "query:" prefix). Using the wrong mode quietly hurts quality.</li><li><b>Normalize</b> vectors and use the metric the model was trained for.</li><li>Batch requests, cache embeddings by content hash, and store the model name/version with every vector — vectors from different models are not comparable, so switching models means re-embedding everything.</li><li>Some models support shorter vectors (Matryoshka) or int8/binary quantization to cut storage.</li></ul>`,
                    c: `# pip install sentence-transformers   (runs on your machine; downloads the model once)
import numpy as np
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")      # small, fast open-source model (384 dims)

docs = [
    "How to reset your password from the login page",
    "Invoices are emailed on the first of each month",
    "Error E401 means your API key is invalid or expired",
]
doc_vecs = model.encode(docs, normalize_embeddings=True, batch_size=64)
query_vec = model.encode("I forgot my login", normalize_embeddings=True)

scores = doc_vecs @ query_vec            # cosine similarity, because vectors are normalized
for i in np.argsort(-scores):
    print(round(float(scores[i]), 3), docs[i])`
                }
            ],
            iq: [
                ["B", `What is an embedding?`, `<p>A dense vector representation of text (or other data) produced by a trained model so that semantically similar inputs are close together in vector space.</p>`],
                ["B", `Cosine similarity vs dot product vs Euclidean distance?`, `<p>Cosine measures the angle (ignores length); dot product includes length; Euclidean measures straight-line distance. For normalized vectors they're equivalent rankings. Use the metric the embedding model was trained with.</p>`],
                ["S", `When does keyword search beat semantic search, and how do you get the best of both?`, `<p>Keyword/BM25 wins on exact tokens: IDs, error codes, product SKUs, names, rare jargon, and new terms the embedding model never saw. Semantic wins on paraphrases and intent. Use hybrid retrieval — run both and fuse rankings (Reciprocal Rank Fusion or weighted scores) — then rerank the top candidates with a cross-encoder.</p>`],
                ["S", `How do you choose and validate an embedding model for a new domain (e.g. legal contracts)?`, `<p>Create an evaluation set: real queries with labeled relevant passages (bootstrap with an LLM, then have experts verify). Compare candidate models (and BM25) on recall@k, MRR and nDCG, plus latency, cost, max input length, language coverage and data-residency needs. Check asymmetric query/document modes. Consider fine-tuning embeddings or adding a reranker if gaps remain.</p>`],
                ["S", `What happens when you upgrade your embedding model in production?`, `<p>Old and new vectors live in different spaces, so you must re-embed the whole corpus. Do it as a migration: build a new index in parallel (dual-write new documents), backfill, evaluate retrieval quality offline and with shadow traffic, then switch reads atomically and keep the old index for rollback. Store the model version with each vector.</p>`],
                ["S", `How would you reduce the storage and cost of 500 million embeddings?`, `<p>Use smaller dimensions (Matryoshka truncation), quantization (float16, int8, binary with rescoring), product quantization in the ANN index, deduplicate near-identical chunks, tier cold data to disk-based indexes, and only embed content that's actually searched. Measure the recall loss of each step on your eval set.</p>`]
            ]
        },
        {
            id: "ragp", t: "Building a RAG Pipeline", d: "Chunking, retrieval, prompt assembly and grounded answers with citations.", L: [
                {
                    id: "chunk", t: "Chunking strategies", m: 25, b: `<p>Documents are split into <b>chunks</b> that are embedded and retrieved individually. Chunking is one of the biggest quality levers in RAG.</p><ul><li><b>Fixed size with overlap</b> (e.g. 300–800 tokens, 10–20% overlap): simple baseline; overlap keeps sentences that cross a boundary.</li><li><b>Recursive / structural</b>: split on headings, then paragraphs, then sentences — keeps meaning together. Use document structure (Markdown headers, HTML sections, code functions, table rows).</li><li><b>Semantic chunking</b>: split where embedding similarity between sentences drops.</li><li>Too small → missing context; too large → diluted embeddings and wasted prompt tokens.</li><li>Store <b>metadata</b> with each chunk: source, title, section, page, date, permissions. Prepend the title/section to the chunk text.</li><li><b>Contextual retrieval</b>: use an LLM to write a short sentence situating each chunk in its document, and prepend it before embedding and keyword indexing — fewer failed retrievals.</li><li><b>Parent-child</b>: retrieve small chunks, but send the larger parent section to the model.</li></ul>`,
                    c: `doc = """# Refund policy
Customers can request a refund within 30 days of purchase.
Refunds are issued to the original payment method within 5 business days.

# Shipping
Orders ship within 2 days. Express shipping is available in metro cities.
International shipping takes 7 to 14 days."""

# Structural chunking: split on headings, keep the heading with its text
sections, current = [], None
for line in doc.splitlines():
    if line.startswith("# "):
        current = {"title": line[2:], "text": ""}
        sections.append(current)
    elif current and line.strip():
        current["text"] += line.strip() + " "

for s in sections:
    chunk = f"{s['title']}: {s['text'].strip()}"
    print(len(chunk.split()), "words |", chunk)

# Fixed-size character chunks with overlap
text = doc.replace("\\n", " ")
size, overlap = 120, 30
pieces = [text[i:i + size] for i in range(0, len(text), size - overlap)]
print(len(pieces), "fixed-size chunks; first two overlap by", overlap, "chars")`,
                    k: "Write <code>chunk_words(text, size, overlap)</code> that splits text into chunks of <code>size</code> words, each starting <code>size - overlap</code> words after the previous one. Join words with single spaces, stop once a chunk reaches the end of the text, and raise <code>ValueError</code> if <code>overlap &gt;= size</code>.",
                    s: `def chunk_words(text, size, overlap):
    if overlap >= size:
        raise ValueError("overlap must be smaller than size")
    words = text.split()
    chunks, step = [], size - overlap
    for start in range(0, len(words), step):
        chunks.append(" ".join(words[start:start + size]))
        if start + size >= len(words):
            break
    return chunks`, ch: `t = "a b c d e f g h i j"
assert chunk_words(t, 4, 1) == ["a b c d", "d e f g", "g h i j"], chunk_words(t, 4, 1)
assert chunk_words(t, 5, 0) == ["a b c d e", "f g h i j"]
assert chunk_words(t, 20, 5) == [t], "short text is one chunk"
assert chunk_words("x  y\\n z", 2, 0) == ["x y", "z"]
assert chunk_words("", 3, 1) == []
try:
    chunk_words(t, 3, 3)
    assert False, "overlap >= size should raise ValueError"
except ValueError:
    pass`
                },
                {
                    id: "gen", t: "Retrieve, then generate (with citations)", m: 30, b: `<p>The RAG loop at query time:</p><ol><li>(Optionally) rewrite the user question into a good search query, using chat history.</li><li>Retrieve top-k chunks (hybrid search + filters for permissions), rerank, keep the best few.</li><li>Build the prompt: instructions, the chunks with ids/sources, then the question.</li><li>Generate an answer that cites sources, and says "I don't know" when the context doesn't contain the answer.</li></ol><ul><li>Order matters: put documents first and the question last; deduplicate near-identical chunks; respect a token budget.</li><li>Claude can return <b>native citations</b>: send chunks as <code>document</code> content blocks with <code>"citations": {"enabled": True}</code> and the response text comes back with exact cited spans.</li><li>Long context or RAG? With 1M-token context windows, a small, stable knowledge base can simply go in the prompt (with prompt caching). RAG wins when the corpus is large, changes often, or needs per-user permissions.</li></ul><pre>response = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000,
    system="Answer only from the provided documents. Cite them. If they don't contain the answer, say so.",
    messages=[{"role": "user", "content": context + "\\n\\nQuestion: " + question}],
)</pre>`,
                    c: `KB = [
    {"id": "refund-1", "text": "Refunds can be requested within 30 days of purchase."},
    {"id": "refund-2", "text": "Refunds go back to the original payment method within 5 business days."},
    {"id": "ship-1", "text": "Orders ship within 2 days; international shipping takes 7 to 14 days."},
]

def retrieve(question, k=2):
    q = set(question.lower().replace("?", "").split())
    scored = [(len(q & set(d["text"].lower().replace(".", "").replace(";", "").split())), d) for d in KB]
    return [d for score, d in sorted(scored, key=lambda x: -x[0])[:k] if score > 0]

def build_prompt(question, chunks):
    sources = "\\n".join(f"[{c['id']}] {c['text']}" for c in chunks)
    return (f"<sources>\\n{sources}\\n</sources>\\n\\n"
            "Answer using only the sources and cite them like [refund-1]. "
            "If the sources don't contain the answer, say you don't know.\\n\\n"
            f"Question: {question}")

question = "How many days do refunds take?"
chunks = retrieve(question)
print(build_prompt(question, chunks))`,
                    k: "Write <code>build_context(chunks, max_chars)</code>. <code>chunks</code> is a list of dicts with <code>id</code>, <code>text</code> and <code>score</code>. Sort by score (highest first), skip chunks whose text duplicates one already included, and add lines formatted <code>[id] text</code> while the total length of the joined result stays within <code>max_chars</code> (skip a chunk that doesn't fit, but keep trying smaller ones). Join lines with <code>\"\\n\"</code>.",
                    s: `def build_context(chunks, max_chars):
    lines, seen = [], set()
    for c in sorted(chunks, key=lambda c: c["score"], reverse=True):
        if c["text"] in seen:
            continue
        line = f"[{c['id']}] {c['text']}"
        if len("\\n".join(lines + [line])) <= max_chars:
            lines.append(line)
            seen.add(c["text"])
    return "\\n".join(lines)`, ch: `cs = [{"id": "a", "text": "alpha", "score": 0.2}, {"id": "b", "text": "beta", "score": 0.9},
      {"id": "c", "text": "beta", "score": 0.5}, {"id": "d", "text": "a very long chunk of text here", "score": 0.8}]
assert build_context(cs, 1000) == "[b] beta\\n[d] a very long chunk of text here\\n[a] alpha", build_context(cs, 1000)
r = build_context(cs, 20)
assert r == "[b] beta\\n[a] alpha", f"the long chunk doesn't fit but the smaller one does: got {r!r}"
assert build_context(cs, 3) == ""
assert len(build_context(cs, 30)) <= 30`
                }
            ],
            iq: [
                ["B", `What is RAG and why use it instead of fine-tuning?`, `<p>Retrieval-Augmented Generation retrieves relevant documents at query time and gives them to the model as context. It keeps answers grounded and up to date, supports citations and per-user permissions, and updates instantly when documents change. Fine-tuning changes model behaviour/style but is a poor way to inject frequently changing facts.</p>`],
                ["B", `Why do we chunk documents?`, `<p>Embedding models and prompts have size limits, and retrieval is more precise when each vector represents one focused piece of content. Chunks let you retrieve just the relevant parts.</p>`],
                ["S", `How do you choose chunk size and overlap?`, `<p>Start from the content's structure (sections, paragraphs, functions) and the embedding model's sweet spot (often a few hundred tokens), add modest overlap, and then tune empirically: measure retrieval recall@k and answer quality on an eval set for several settings. Different document types often need different strategies. Consider parent-child retrieval when small chunks retrieve well but answers need more context.</p>`],
                ["S", `Users say the bot "makes things up" even with RAG. How do you debug it?`, `<p>Separate retrieval from generation. Check whether the right chunk was retrieved (log retrieved ids; measure recall on failing queries). If not: fix chunking, add hybrid search, query rewriting, metadata filters or a reranker. If yes but the answer is wrong: tighten instructions (answer only from sources, say "I don't know"), reduce noisy context, require citations, use native citation features, and add a groundedness check. Track both stages with evals.</p>`],
                ["S", `When would you use long context instead of RAG?`, `<p>When the knowledge base is small enough to fit comfortably in the context window, changes rarely, and all users may see all of it — put it in the prompt with prompt caching. It avoids retrieval misses. RAG is better for large or fast-changing corpora, per-user permissions, lower per-request cost and latency, and when you need traceable sources. Hybrids are common: retrieve whole documents, not tiny chunks, into a large context.</p>`],
                ["S", `How do you handle permissions in a RAG system for an enterprise?`, `<p>Store ACL metadata (users, groups, tenant) with each chunk, sync it from the source systems, and filter at query time in the retrieval layer using the authenticated user's identity — never rely on the prompt to hide data. Handle permission changes and deletions promptly (incremental sync, tombstones), audit access, and test for leaks across tenants.</p>`]
            ]
        },
        {
            id: "ragv", t: "Vector Search at Scale", d: "ANN indexes, vector databases, hybrid search and reranking.", L: [
                {
                    id: "ann", t: "Vector databases & ANN indexes", m: 30, b: `<p>Exact (brute-force) search compares the query to every vector — fine up to ~1M vectors on a GPU/CPU, too slow beyond. <b>Approximate nearest neighbour (ANN)</b> indexes trade a little recall for huge speed-ups.</p><ul><li><b>IVF</b> (inverted file): cluster vectors with k-means; at query time search only the <code>nprobe</code> closest clusters.</li><li><b>HNSW</b>: a multi-layer graph you greedily walk towards the query. Excellent recall/latency, more memory; parameters <code>M</code>, <code>efConstruction</code>, <code>efSearch</code>.</li><li><b>PQ</b> (product quantization): compress vectors into short codes — fits billions of vectors in RAM, with some accuracy loss. Often combined: IVF-PQ.</li><li>Disk-based indexes (DiskANN) for very large corpora.</li><li>Options: pgvector (PostgreSQL), FAISS (library), Qdrant, Weaviate, Milvus, Pinecone, Elasticsearch/OpenSearch, Redis. Choose based on scale, filtering needs, hybrid search, operations and cost — "Postgres + pgvector" covers many apps.</li></ul><div class="tip">Always measure recall@k of your ANN settings against exact search — defaults can silently lose results.</div>`,
                    c: `import numpy as np, time

rng = np.random.default_rng(0)
X = rng.normal(size=(20_000, 64)).astype(np.float32)
X /= np.linalg.norm(X, axis=1, keepdims=True)
q = rng.normal(size=64).astype(np.float32)
q /= np.linalg.norm(q)

t = time.perf_counter()
exact = np.argsort(-(X @ q))[:10]
print(f"exact search: {(time.perf_counter() - t) * 1000:.1f} ms over {len(X)} vectors")

# IVF: k-means into 100 clusters, then search only the closest clusters
k = 100
C = X[rng.choice(len(X), k, replace=False)]
for _ in range(5):
    assign = np.argmax(X @ C.T, axis=1)
    C = np.stack([X[assign == j].mean(0) if np.any(assign == j) else C[j] for j in range(k)])
    C /= np.linalg.norm(C, axis=1, keepdims=True)

def ivf_search(q, nprobe, top=10):
    probe = np.argsort(-(C @ q))[:nprobe]
    ids = np.where(np.isin(assign, probe))[0]
    return ids[np.argsort(-(X[ids] @ q))[:top]], len(ids)

# Random data has no natural clusters, so IVF needs a large nprobe here; real embeddings cluster far better.
for nprobe in [1, 5, 20, 50]:
    found, scanned = ivf_search(q, nprobe)
    recall = len(set(found) & set(exact)) / 10
    print(f"nprobe={nprobe:>2}: scanned {scanned:>6} vectors, recall@10 = {recall:.1f}")`,
                    k: "Write <code>recall_at_k(approx, exact, k)</code>: the fraction of the true top-<code>k</code> results (<code>exact[:k]</code>) that also appear in the approximate top-<code>k</code> (<code>approx[:k]</code>).",
                    s: `def recall_at_k(approx, exact, k):
    return len(set(approx[:k]) & set(exact[:k])) / k`, ch: `assert recall_at_k([1, 2, 3], [1, 2, 3], 3) == 1.0
assert recall_at_k([1, 9, 3, 4], [1, 2, 3, 4], 4) == 0.75
assert recall_at_k([5, 6], [1, 2], 2) == 0.0
assert recall_at_k([1, 2, 3, 4], [4, 9, 9, 9], 1) == 0.0, "only compare the first k of each list"`
                },
                {
                    id: "hybrid", t: "Hybrid search, filters & reranking", m: 30, b: `<ul><li><b>Hybrid search</b>: run keyword (BM25) and vector search in parallel, then fuse. <b>Reciprocal Rank Fusion</b> needs no score calibration: <code>score(d) = Σ 1 / (k + rank(d))</code> with k ≈ 60 and ranks starting at 1.</li><li><b>Metadata filters</b> (tenant, permissions, date, language): pre-filtering is accurate but can be slow with very selective filters; post-filtering can return too few results. Good vector databases do filtered HNSW natively.</li><li><b>Reranking</b>: a cross-encoder reads query + candidate together and scores relevance much more accurately than embeddings. Retrieve ~50–100 candidates cheaply, rerank, keep the top 5–10. An LLM can also act as a reranker for small candidate sets.</li><li><b>MMR</b> (maximal marginal relevance) adds diversity so the top results aren't near-duplicates.</li></ul>`,
                    c: `import math
from collections import Counter

docs = {
    "d1": "reset password from login page",
    "d2": "error E401 invalid api key",
    "d3": "forgot my login credentials help",
    "d4": "billing invoice monthly email",
}
N = len(docs)
avgdl = sum(len(t.split()) for t in docs.values()) / N
df = Counter(w for t in docs.values() for w in set(t.split()))

def bm25(query, text, k1=1.5, b=0.75):
    tf, dl, score = Counter(text.split()), len(text.split()), 0.0
    for w in query.split():
        if w in tf:
            idf = math.log(1 + (N - df[w] + 0.5) / (df[w] + 0.5))
            score += idf * tf[w] * (k1 + 1) / (tf[w] + k1 * (1 - b + b * dl / avgdl))
    return score

query = "forgot password"
keyword_rank = sorted(docs, key=lambda d: -bm25(query, docs[d]))
semantic_rank = ["d3", "d1", "d2", "d4"]          # pretend these came from a vector index
print("BM25:    ", keyword_rank)
print("semantic:", semantic_rank)

def rrf(rankings, k=60):
    scores = {}
    for ranking in rankings:
        for rank, doc in enumerate(ranking, start=1):
            scores[doc] = scores.get(doc, 0) + 1 / (k + rank)
    return sorted(scores, key=lambda d: (-scores[d], d))

print("fused:   ", rrf([keyword_rank, semantic_rank]))`,
                    k: "Implement <code>rrf(rankings, k=60)</code> (Reciprocal Rank Fusion): <code>rankings</code> is a list of ranked lists of doc ids (rank 1 = first). Return all doc ids sorted by fused score <code>Σ 1/(k + rank)</code>, highest first, breaking ties by doc id ascending.",
                    s: `def rrf(rankings, k=60):
    scores = {}
    for ranking in rankings:
        for rank, doc in enumerate(ranking, start=1):
            scores[doc] = scores.get(doc, 0.0) + 1.0 / (k + rank)
    return sorted(scores, key=lambda d: (-scores[d], d))`, ch: `assert rrf([["a", "b", "c"], ["a", "b", "c"]]) == ["a", "b", "c"]
assert rrf([["a", "b"], ["b", "a"]]) == ["a", "b"], "equal scores -> sort by id"
assert rrf([["x", "y", "z"], ["z", "y"]]) == ["z", "y", "x"], "z: 1/63 + 1/61 beats y: 1/62 + 1/62"
assert rrf([["a", "b", "c"], ["c"]], k=1) == ["c", "a", "b"], "k changes how much top ranks dominate"
assert rrf([]) == []`
                }
            ],
            iq: [
                ["B", `What is approximate nearest neighbour (ANN) search?`, `<p>Algorithms and indexes (HNSW, IVF, PQ) that find vectors very close to the query without comparing against every vector, trading a small loss of recall for large speed and memory gains.</p>`],
                ["B", `What does a reranker do?`, `<p>It re-scores a small set of retrieved candidates by reading the query and each candidate together (cross-encoder or LLM), producing a more accurate relevance order than embedding similarity alone.</p>`],
                ["S", `Compare HNSW and IVF-PQ. When would you pick each?`, `<p>HNSW: graph-based, excellent recall at low latency, supports incremental inserts, but memory-heavy (full vectors + graph) and deletes are awkward. IVF-PQ: cluster + compressed codes, much smaller memory, good for hundreds of millions to billions of vectors, slightly lower recall, needs training and periodic re-clustering. Pick HNSW for up to tens of millions with RAM available; IVF-PQ or disk-based indexes for massive scale or tight memory.</p>`],
                ["S", `pgvector or a dedicated vector database?`, `<p>pgvector keeps vectors next to relational data: transactions, joins, existing backups/ops, SQL filters — ideal up to roughly tens of millions of vectors and for teams already on PostgreSQL. Dedicated databases (Qdrant, Milvus, Pinecone, Weaviate) offer better performance at large scale, built-in hybrid search, filtered ANN, sharding and replication for vectors. Decide on scale, latency targets, filtering complexity, team skills and cost.</p>`],
                ["S", `How do you handle highly selective metadata filters with ANN search?`, `<p>Post-filtering the ANN top-k can return too few results; pure pre-filtering with brute-force works for small filtered sets. Use engines with filter-aware HNSW, partition the index by high-cardinality filters (per-tenant indexes or namespaces), increase ef/k with the filter's selectivity, or fall back to exact search when the filtered set is small. Measure recall under realistic filters.</p>`],
                ["S", `Explain Reciprocal Rank Fusion and why it's popular for hybrid search.`, `<p>RRF sums <code>1/(k + rank)</code> across the result lists. It uses only ranks, so it needs no normalization between incomparable scores (BM25 vs cosine), it's robust and parameter-light (k ≈ 60), and documents that appear high in several lists rise to the top. Weighted score fusion can do better but needs calibration on an eval set.</p>`]
            ]
        },
        {
            id: "raga", t: "Advanced RAG & Evaluation", d: "Query transformation, agentic retrieval, measuring quality and running RAG in production.", L: [
                {
                    id: "advq", t: "Query rewriting, HyDE & agentic retrieval", m: 25, run: false, b: `<ul><li><b>Query rewriting</b>: turn a chat follow-up ("what about the pro plan?") into a standalone query using conversation history.</li><li><b>Multi-query</b>: generate several phrasings, retrieve for each, fuse with RRF — better recall for vague questions.</li><li><b>HyDE</b>: have the LLM write a hypothetical answer, embed <i>that</i>, and search with it — answer-shaped text often matches documents better than a short question.</li><li><b>Decomposition / multi-hop</b>: split "Compare our 2024 and 2025 refund policies" into sub-questions, retrieve for each, then synthesize.</li><li><b>Agentic retrieval</b>: give the model a search tool and let it decide what and how often to search, reading results before answering. More flexible, but slower and costlier — cap the number of searches.</li><li><b>Routing</b>: pick the right index or data source (docs vs SQL database vs web) per question.</li></ul>`,
                    c: `# Runs on your machine: pip install anthropic   then:  ant auth login   (or set ANTHROPIC_API_KEY)
import json
import anthropic

client = anthropic.Anthropic()

def rewrite_queries(history, question, n=3):
    response = client.messages.create(
        model="claude-opus-5-5",
        max_tokens=16000,
        system="You write search queries for a document search engine.",
        messages=[{"role": "user", "content":
            f"Conversation so far:\\n{history}\\n\\nLatest question: {question}\\n\\n"
            f"Write {n} different standalone search queries that would find documents answering it."}],
        output_config={"format": {"type": "json_schema", "schema": {
            "type": "object",
            "properties": {"queries": {"type": "array", "items": {"type": "string"}}},
            "required": ["queries"], "additionalProperties": False}}},
    )
    return json.loads(response.content[0].text)["queries"]

queries = rewrite_queries("User asked about the Basic plan's storage limit.", "and what about Pro?")
print(queries)   # e.g. ["Pro plan storage limit", "How much storage does the Pro plan include", ...]
# results = rrf([search(q) for q in queries])   # retrieve per query, then fuse`
                },
                {
                    id: "rageval", t: "Evaluating RAG", m: 30, b: `<p>Evaluate the two stages separately — otherwise you can't tell what to fix.</p><table><tr><th>Stage</th><th>Metric</th><th>Question it answers</th></tr><tr><td>Retrieval</td><td>Recall@k</td><td>Did the relevant chunk make it into the top k?</td></tr><tr><td>Retrieval</td><td>MRR</td><td>How high was the first relevant result? (mean of 1/rank)</td></tr><tr><td>Retrieval</td><td>nDCG</td><td>Are the most relevant results ranked highest (graded relevance)?</td></tr><tr><td>Generation</td><td>Faithfulness / groundedness</td><td>Is every claim supported by the retrieved context?</td></tr><tr><td>Generation</td><td>Answer correctness &amp; relevance</td><td>Does it answer the question correctly and completely?</td></tr><tr><td>Generation</td><td>Citation accuracy</td><td>Do the citations point to text that supports the claim?</td></tr></table><ul><li>Build a test set of real questions with the ids of relevant chunks and reference answers; include unanswerable questions (the right answer is "I don't know").</li><li>Use LLM judges with clear rubrics for faithfulness and correctness (see the Evals course); frameworks like RAGAS package these metrics.</li><li>In production: track no-answer rate, thumbs up/down, citation clicks, and sample conversations for review.</li></ul>`,
                    c: `import math

# For each query: the ranked list of retrieved ids, and the set of truly relevant ids
results = [
    (["c3", "c7", "c1"], {"c7"}),
    (["c2", "c9", "c4"], {"c2", "c4"}),
    (["c5", "c6", "c8"], {"c1"}),
]

def recall_at_k(ranked, relevant, k):
    return len(set(ranked[:k]) & relevant) / len(relevant)

def ndcg_at_k(ranked, relevant, k):
    dcg = sum(1 / math.log2(i + 2) for i, d in enumerate(ranked[:k]) if d in relevant)
    ideal = sum(1 / math.log2(i + 2) for i in range(min(k, len(relevant))))
    return dcg / ideal

for k in [1, 3]:
    r = sum(recall_at_k(rk, rel, k) for rk, rel in results) / len(results)
    n = sum(ndcg_at_k(rk, rel, k) for rk, rel in results) / len(results)
    print(f"recall@{k} = {r:.2f}   nDCG@{k} = {n:.2f}")`,
                    k: "Write <code>mrr(results)</code> — Mean Reciprocal Rank. <code>results</code> is a list of <code>(ranked_ids, relevant_ids)</code> pairs. For each query take 1/rank of the <b>first</b> relevant result (rank starts at 1; 0 if none is relevant), then average over all queries.",
                    s: `def mrr(results):
    total = 0.0
    for ranked, relevant in results:
        for rank, doc in enumerate(ranked, start=1):
            if doc in relevant:
                total += 1 / rank
                break
    return total / len(results)`, ch: `assert mrr([(["a", "b"], {"a"})]) == 1.0
assert mrr([(["a", "b", "c"], {"c"})]) == 1 / 3
assert mrr([(["x", "y"], {"z"})]) == 0.0
r = mrr([(["c3", "c7", "c1"], {"c7"}), (["c2", "c9", "c4"], {"c2", "c4"}), (["c5", "c6"], {"c1"})])
assert abs(r - (0.5 + 1 + 0) / 3) < 1e-9, "only the first relevant result counts"`
                },
                {
                    id: "ragprod", t: "RAG in production", m: 25, b: `<ul><li><b>Ingestion pipeline</b>: connectors → parsing (PDF/HTML/tables/OCR) → cleaning → chunking → embedding → indexing. Make it incremental (content hashes), idempotent and observable. Handle updates and <b>deletes</b> (tombstones) — stale chunks are a top source of wrong answers.</li><li><b>Freshness</b>: event-driven updates for critical sources, scheduled re-syncs for the rest; show "last updated" in citations.</li><li><b>Security</b>: per-user ACL filtering at retrieval time, tenant isolation, PII handling, prompt-injection-aware handling of retrieved content.</li><li><b>Latency budget</b>: query rewrite + retrieval + rerank + generation. Parallelize retrievers, cache embeddings of frequent queries, stream the answer, use prompt caching for the stable system prompt.</li><li><b>Cost</b>: embedding volume, vector storage, reranker calls, LLM tokens — fewer, better chunks in the prompt.</li><li><b>Monitoring</b>: retrieval scores, empty/low-confidence results, no-answer rate, feedback, latency percentiles; re-run the offline eval on every change (chunking, model, prompt).</li></ul>`
                }
            ],
            iq: [
                ["B", `What are recall@k and MRR?`, `<p>Recall@k: the fraction of relevant items that appear in the top k results. MRR: the average over queries of 1/rank of the first relevant result — rewards putting a relevant result at the very top.</p>`],
                ["B", `What is HyDE?`, `<p>Hypothetical Document Embeddings: the LLM writes a plausible answer to the question, and that answer (not the short question) is embedded and used for vector search, often matching relevant documents better.</p>`],
                ["S", `Design the evaluation strategy for a customer-support RAG assistant.`, `<ul><li>Dataset: a few hundred real questions (sampled from tickets) with relevant document ids and reference answers, plus unanswerable and adversarial ones; refresh regularly from production failures.</li><li>Retrieval metrics (recall@k, MRR) and generation metrics (correctness, faithfulness, citation accuracy, refusal when appropriate) with calibrated LLM judges plus periodic human review.</li><li>Run in CI on every change; compare against the baseline with confidence intervals.</li><li>Online: deflection/resolution rate, CSAT, escalations, feedback, cost and latency.</li></ul>`],
                ["S", `How do you keep a RAG index consistent with source systems that change constantly?`, `<p>Use change data capture or webhooks from sources, content hashing to skip unchanged documents, versioned chunk ids derived from document id + section, and delete/replace all chunks of a document atomically on update. Process deletes and permission changes with high priority, run periodic full reconciliation to catch missed events, and monitor index lag.</p>`],
                ["S", `When should retrieval be agentic (the model calls a search tool) rather than a fixed pipeline?`, `<p>When questions are open-ended, multi-hop or need iterative exploration across sources, and the extra latency/cost is acceptable. Fixed pipelines are faster, cheaper, more predictable and easier to evaluate for common single-hop questions. Many systems route: fixed RAG for simple questions, agentic search for complex ones, with step limits and evaluation of trajectories.</p>`],
                ["S", `What would you log for each RAG request, and why?`, `<p>Request id, user/tenant, rewritten queries, retrieved chunk ids with scores and versions, reranker scores, the final prompt size, model and parameters, answer, citations, latency per stage, token usage and cost, and user feedback. This makes failures reproducible, lets you build eval sets from real traffic, and supports audits — store it with access controls and retention rules for PII.</p>`]
            ]
        }
    ]
};
