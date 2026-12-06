// PyML Path — course catalog shown on courses.html after login.
// Each course opens course.html?c=<id>, which loads its lessons from courses/<id>.js.
// To add a course: write courses/<id>.js and add an entry here with a unique id and progressKey.
// "progressKey" is the localStorage prefix for that course's progress (the user id is appended).
// "modules", "topics" and "minutes" are fallbacks shown until the user opens the course once
// (topics include each module's interview-questions page); after that the course page writes
// a live summary that the dashboard reads instead.
window.PYML_COURSES = [
    {
        id: "pyml", track: "Python, AI & ML", title: "Python to AI/ML Developer", tag: "Python", icon: "py",
        desc: "Python foundations, advanced Python, NumPy & Pandas, math for ML, scikit-learn, deep learning, NLP & GenAI, and MLOps — with runnable code in the browser.",
        href: "course.html?c=pyml", progressKey: "pyml-progress-v1-", modules: 9, topics: 68, minutes: 1472
    },
    {
        id: "llm", track: "Python, AI & ML", title: "LLM APIs & Prompting", tag: "LLM", icon: "AI",
        desc: "How LLMs work, the Claude API, tokens and context windows, prompt design, structured output, prompt injection, tool use, retries and cost control.",
        href: "course.html?c=llm", progressKey: "llm-progress-v1-", modules: 3, topics: 13, minutes: 297
    },
    {
        id: "rag", track: "Python, AI & ML", title: "RAG & Vector Search", tag: "RAG", icon: "vx",
        desc: "Embeddings and similarity, chunking, retrieval and grounded generation, ANN indexes, hybrid search with BM25 and RRF, reranking, and evaluating RAG.",
        href: "course.html?c=rag", progressKey: "rag-progress-v1-", modules: 4, topics: 14, minutes: 313
    },
    {
        id: "agents", track: "Python, AI & ML", title: "AI Agents", tag: "Agents", icon: "ag",
        desc: "Workflows vs agents, the agent loop, tool design, planning, memory, multi-agent systems, guardrails, tracing and MCP.",
        href: "course.html?c=agents", progressKey: "agents-progress-v1-", modules: 3, topics: 12, minutes: 261
    },
    {
        id: "evals", track: "Python, AI & ML", title: "LLM Evals", tag: "Evals", icon: "ev",
        desc: "Building eval sets, graders and metrics, LLM-as-judge and calibration, eval harnesses, confidence intervals, regression testing and evals in production.",
        href: "course.html?c=evals", progressKey: "evals-progress-v1-", modules: 3, topics: 11, minutes: 251
    },
    {
        id: "sql", track: "Data", title: "SQL Databases", tag: "SQL", icon: "db",
        desc: "SELECT to window functions, recursive CTEs, analytics queries, normalization and constraints, indexes, transactions, query optimization and scaling — run queries in the browser.",
        href: "course.html?c=sql", progressKey: "sql-progress-v1-", modules: 5, topics: 24, minutes: 580
    },
    {
        id: "java", track: "Java & Spring", title: "Java", tag: "Java", icon: "jv",
        desc: "Core Java and OOP, collections, generics, streams, modern Java 21, concurrency and virtual threads, JVM memory and GC, profiling, SOLID and testing.",
        href: "course.html?c=java", progressKey: "java-progress-v1-", modules: 5, topics: 22, minutes: 558
    },
    {
        id: "spring", track: "Java & Spring", title: "Spring Boot", tag: "Spring", icon: "sb",
        desc: "Dependency injection and auto-configuration, REST APIs, validation, JPA and transactions, security with JWT, testing, observability, messaging, microservices and deployment.",
        href: "course.html?c=spring", progressKey: "spring-progress-v1-", modules: 5, topics: 21, minutes: 537
    }
];
