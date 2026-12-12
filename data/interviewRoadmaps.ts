import type { Roadmap } from "@/lib/types";

/* [id, name, P0?, indirect questions separated by |, extra note] */
type Q = [string, string, 0 | 1, string, string?];
type Section = [id: string, name: string, questions: Q[]];
type Stage = [id: string, name: string, description: string, sections: Section[]];
type CompactTopic = {
    id: string;
    name: string;
    description: string;
    sections: {
        id: string;
        name: string;
        questions: string[];
    }[];
};

const STAGES: Stage[] = [
    ["java-core-interview", "Java Core & JVM", "Java fundamentals that surface in backend interviews.", [
        ["java-language", "Language and collections", [
            ["java-equals-hashcode", "Explain equals() and hashCode() and their collection contract", 1,
                "You put an object in a HashSet and contains() returns false. Why?|Why can two equal-looking keys create two Map entries?|What breaks if hashCode() always returns 1?",
                "Keep key fields immutable."],
            ["java-hashmap", "Explain how HashMap handles collisions and resizes", 1,
                "Why can a lookup become slower than O(1)?|What happens when two threads write to the same map?|Why pre-size a map before loading a million rows?",
                "Cover bucket index, treeification and load factor."],
            ["java-collections", "Choose List, Set, or Map for a given access pattern", 0,
                "How would you remove duplicates but keep the order?|Why did looping over list.contains() make the job slow?|How would you keep entries sorted as they arrive?"],
            ["java-immutability", "Design an immutable class and explain why it helps", 0,
                "Why is String safe to use as a map key?|The class has only getters, yet its data changed. How?|How do you share an object across threads without locks?"],
            ["java-exceptions", "Explain checked vs unchecked exceptions and exception propagation", 1,
                "What is propagation in Java?|If method C throws and only A has a catch, what happens to B?|Does finally run if the try block returns?",
                "'Propagation' can mean exception propagation or @Transactional propagation. Ask which."],
        ]],
        ["java-runtime", "JVM and concurrency", [
            ["java-memory", "Describe stack, heap, garbage collection, and common memory issues", 0,
                "The service restarts every few hours. Where do you look?|Can Java leak memory when it has a GC?|Why does deep recursion crash differently from loading a huge list?"],
            ["java-thread-safe", "Make shared state thread-safe and explain the trade-offs", 1,
                "Why does count++ give wrong totals under load?|One thread sets a flag but another never sees it. Why?|Two requests each wait on the other forever. What happened?",
                "Compare synchronized, volatile, atomics and locks."],
            ["java-executor", "Use ExecutorService and handle task failures or shutdown", 1,
                "Why not create a new thread per request?|A background task failed but nothing was logged. Why?|What happens when tasks arrive faster than they finish?",
                "Cover pool sizing, queue, rejection policy and graceful shutdown."],
            ["java-completable-future", "Compose async calls with CompletableFuture", 0,
                "Three downstream calls take 1s each. How do you respond in about 1s?|What if one of them hangs?|Which thread runs your callback?"],
            ["java-modern", "Explain records, sealed types and virtual threads", 0,
                "How would you cut DTO boilerplate?|How can thousands of blocking calls run without a huge thread pool?|How do you limit who may implement an interface?"],
            ["java-streams", "Explain when Java streams improve clarity and when a loop is better", 0,
                "Why did your map() never execute?|Can you reuse a stream?|When would parallel() make things worse?"],
        ]],
    ]],
    ["spring-boot-foundations", "Spring Boot & Dependency Injection", "How a Spring application is assembled and configured.", [
        ["spring-container", "IoC container and beans", [
            ["spring-di", "Explain dependency injection and constructor injection", 1,
                "Why avoid using new for a service class?|Startup fails with two matching beans. What do you do?|What does a circular dependency tell you?"],
            ["spring-bean-lifecycle", "Describe bean creation and lifecycle hooks", 0,
                "Where would you load a cache at startup?|Is a singleton bean thread-safe?|What happens when a singleton depends on a prototype?"],
            ["spring-auto-config", "Explain Spring Boot auto-configuration and starters", 1,
                "You only added a dependency and got a DataSource. How?|How do you replace a default bean?|How do you find out why a bean was not created?",
                "Mention conditional annotations."],
            ["spring-profiles", "Manage environment-specific configuration safely", 0,
                "The same JAR must run in QA and prod. How?|Which wins: an environment variable or application.yml?|How do you turn a feature on in one environment only?"],
            ["spring-proxies", "Explain AOP proxies and the self-invocation pitfall", 0,
                "@Transactional or @Async did nothing. Why?|Why can't a private method be intercepted by a proxy?|How would you time every service call without editing each one?"],
        ]],
        ["spring-application", "Application structure", [
            ["spring-layering", "Separate controller, service, and repository responsibilities", 0,
                "Where should a business rule live?|Why not return JPA entities from an API?|How does a request travel from the server to your method?"],
            ["spring-validation", "Validate request data and return useful errors", 0,
                "A client sends a negative amount. Where is it stopped?|Why did your @NotNull get ignored?|How do you validate one field against another?"],
            ["spring-exception", "Centralize REST exception handling with clear response contracts", 1,
                "Users see a stack trace in the response. Fix it.|How do you avoid try-catch in every controller?|Which status do you return for a duplicate record?"],
        ]],
    ]],
    ["spring-rest-security", "REST APIs & Security", "Predictable APIs with clear security boundaries.", [
        ["rest-api", "API design", [
            ["rest-methods", "Choose HTTP methods and status codes for a resource API", 0,
                "What is the difference between updating and patching?|Which calls are safe to retry?|Is 200 with an error body acceptable?"],
            ["rest-pagination", "Design pagination, filtering, and sorting for a growing endpoint", 0,
                "The list API got slow after a year. Why?|Why does page 10,000 take so long?|Users see the same row on two pages. Why?"],
            ["rest-versioning", "Evolve an API without breaking existing clients", 0,
                "Mobile users cannot update today. How do you rename a field?|Which changes are breaking?|How do you retire an old endpoint?"],
            ["rest-idempotency", "Make a retryable create or payment endpoint idempotent", 1,
                "The user clicks Pay twice. What happens?|The client timed out but the server succeeded. Now what?|Two identical requests arrive together on two instances."],
        ]],
        ["spring-security", "Authentication and authorization", [
            ["security-authn-authz", "Distinguish authentication from authorization", 0,
                "When do you return 401 and when 403?|A logged-in user changes the ID in the URL and sees another order. What failed?|Where does Spring check roles?"],
            ["security-jwt", "Explain a token-based authentication flow and its trade-offs", 1,
                "How do you log someone out if the server stores no session?|What if a token is stolen?|Can the client read or change what is inside?",
                "Cover expiry, refresh, revocation and storage."],
            ["security-web", "Protect endpoints against common web and input-handling risks", 0,
                "The frontend works in Postman but not in the browser. Why?|How can a search box delete a table?|When would you disable CSRF protection?"],
        ]],
    ]],
    ["spring-data-transactions", "Persistence, SQL & Transactions", "JPA behaviour, SQL performance and data integrity.", [
        ["database-fundamentals", "SQL and schema design", [
            ["sql-joins", "Explain inner/outer joins and solve a grouped reporting query", 1,
                "List customers who never ordered.|Why did your totals double after adding a join?|What is the difference between WHERE and HAVING?"],
            ["sql-indexes", "Choose an index for a query and explain its write cost", 1,
                "The query was fast in dev and slow in prod. Why?|You added an index but it is not used. Why?|Why not index every column?"],
            ["sql-normalization", "Balance normalization with read-oriented data needs", 0,
                "A customer's address changed. What happens to old invoices?|When would you store the same data twice?|A report needs six joins. What now?"],
        ]],
        ["jpa-transactions", "JPA and transaction behavior", [
            ["jpa-n-plus-one", "Detect and fix the N+1 query problem", 1,
                "One API call runs 101 queries. Why?|What causes LazyInitializationException?|Why not make every relation eager?",
                "Fix with a fetch join, entity graph or batch size."],
            ["spring-transactions", "Explain @Transactional boundaries, propagation and rollback behavior", 1,
                "The second save failed but the first stayed. Why?|How do you keep an audit log when the main operation rolls back?|You caught the exception, so why did you get UnexpectedRollbackException?",
                "Cover proxy boundaries, REQUIRED vs REQUIRES_NEW, and checked vs unchecked rollback."],
            ["jpa-locking", "Choose optimistic or pessimistic locking for a concurrent update", 0,
                "Two users buy the last item. What happens?|One user's edit silently overwrote another's. Fix it.|What does a version column do?"],
            ["db-isolation", "Describe transaction isolation and a real anomaly it prevents", 1,
                "You read a row twice in one transaction and it changed. Why?|Two doctors both go off call, breaking the one-on-call rule. How?|What is your database's default level?"],
        ]],
    ]],
    ["spring-testing-observability", "Testing, Debugging & Production Readiness", "Maintainable services and failure investigation.", [
        ["spring-tests", "Testing strategy", [
            ["unit-integration", "Choose unit, slice, or integration tests for a change", 0,
                "Your test suite takes 20 minutes. What do you change?|How do you test a controller without a database?|All unit tests passed but startup failed. Why?"],
            ["mocking", "Use mocks without hiding the behavior the test should verify", 0,
                "Tests break on every refactor. Why?|What is the difference between @Mock and @MockitoBean?|How do you test code that depends on the current time?"],
            ["test-db", "Test persistence behavior against a realistic database setup", 0,
                "It passed on H2 and failed on PostgreSQL. Why?|How do tests avoid polluting each other?|How do you verify a migration?"],
        ]],
        ["spring-ops", "Operations and troubleshooting", [
            ["spring-slow-api", "Investigate a slow endpoint from request to database", 1,
                "CPU is low but requests time out. Why?|The API is slow only at peak hours. What do you check?|The connection pool is exhausted. What holds the connections?"],
            ["spring-logging", "Choose useful structured logs, metrics, and health checks", 0,
                "One user reports a failure. How do you find their request?|How do you know it is down before users do?|What should never appear in logs?"],
            ["spring-config-secrets", "Keep secrets and environment configuration out of source control", 0,
                "A password was pushed to Git. What do you do?|How does prod get its database password?|How do you rotate a key without downtime?"],
        ]],
    ]],
    ["spring-async-performance", "Caching, Messaging & Performance", "Common scaling topics without assuming microservices.", [
        ["spring-cache", "Caching and performance", [
            ["spring-cache-pattern", "Add caching and handle expiration or invalidation", 0,
                "The price was updated but users see the old one. Why?|A popular key expires and the database spikes. Why?|Why do two instances return different values?"],
            ["spring-performance", "Find whether a bottleneck is CPU, database, network, or lock contention", 0,
                "You doubled the instances and throughput did not move. Why?|What does a thread dump tell you?|Average latency is fine but users complain. Why?"],
        ]],
        ["spring-messaging", "Async work and event-driven services", [
            ["spring-kafka", "Explain a Kafka consumer group, offsets, and retry handling", 0,
                "The same email was sent twice. Why?|One bad message blocks everything behind it. Fix it.|You added consumers but it is no faster. Why?"],
            ["spring-outbox", "Keep database writes and event publishing reliable with an outbox", 0,
                "The order was saved but the event never arrived. Why?|Why not publish inside the transaction?|What if the publisher sends an event twice?"],
            ["spring-monolith-microservices", "Explain when a modular monolith is preferable to microservices", 0,
                "Would you split this app? Why?|One release needs five services deployed together. What is wrong?|How do you keep data consistent across two services?"],
        ]],
    ]],
    ["java-spring-readiness", "Readiness Check", "Pass this before calling the track interview ready.", [
        ["java-spring-mocks", "Mock rounds", [
            ["java-spring-mock-1", "30-minute rapid-fire on all P0 questions", 1,
                "Answer the indirect questions without reading the topic name.", "Pass: at least 80% with an example."],
            ["java-spring-mock-2", "Explain one project request end to end", 1,
                "What happens between the click and the database commit?|Where can it fail?|What would you change at 10x traffic?"],
        ]],
    ]],
];

const state = () => ({ status: "not-started" as const, notes: "" });
const now = new Date().toISOString();

function createCompactRoadmap(
    id: string,
    name: string,
    description: string,
    emoji: string,
    color: string,
    topics: CompactTopic[],
): Roadmap {
    return {
        id,
        name,
        description,
        emoji,
        color,
        duration: `${topics.length} stages`,
        type: "predefined",
        createdAt: now,
        updatedAt: now,
        topics: topics.map((topic) => ({
            ...topic,
            ...state(),
            subtopics: topic.sections.map((section) => ({
                id: section.id,
                name: section.name,
                ...state(),
                problems: section.questions.map((question, index) => ({
                    id: `${section.id}-q${index + 1}`,
                    name: question,
                    difficulty: "medium" as const,
                    status: "not-started" as const,
                    notes: "",
                })),
            })),
        })),
    };
}

export const JAVA_SPRING_ROADMAP: Roadmap = {
    id: "java-spring-backend-interviews",
    name: "Java Spring Boot Backend Interview Prep",
    description: "Interview-ready preparation for a Java backend engineer with around two years of experience.",
    emoji: "☕",
    color: "amber",
    duration: `${STAGES.length} stages`,
    type: "predefined",
    createdAt: now,
    updatedAt: now,
    topics: STAGES.map(([id, name, description, sections]) => ({
        id,
        name,
        description,
        ...state(),
        subtopics: sections.map(([sectionId, sectionName, questions]) => ({
            id: sectionId,
            name: sectionName,
            ...state(),
            problems: questions.map(([qid, qname, p0, asks, extra]) => ({
                id: qid,
                name: qname,
                difficulty: "medium" as const,
                status: "not-started" as const,
                notes: JSON.stringify([{
                    id: `${qid}-interview-guidance`,
                    content: [
                    `[${p0 ? "P0" : "P1"}]${extra ? ` ${extra}` : ""}`,
                    "Interviewer may ask:",
                    ...asks.split("|").map((a) => `• ${a}`),
                    ].join("\n"),
                    createdAt: 0,
                    updatedAt: 0,
                }]),
            })),
        })),
    })),
};

export const INTERVIEW_ROADMAPS: Roadmap[] = [
    createCompactRoadmap(
        "dsa-interview-prep",
        "DSA Interview Prep",
        "Practice common coding-interview patterns and explain your approach, complexity, and edge cases clearly.",
        "🧠",
        "cyan",
        [
            {
                id: "dsa-arrays-hashing",
                name: "Arrays, Strings & Hashing",
                description: "Build fluency with lookup, counting, prefix, and in-place array patterns.",
                sections: [
                    { id: "dsa-arrays", name: "Arrays and hash maps", questions: ["Two Sum", "Group Anagrams", "Product of Array Except Self", "Top K Frequent Elements"] },
                    { id: "dsa-strings", name: "String patterns", questions: ["Valid Anagram", "Longest Consecutive Sequence", "Subarray Sum Equals K"] },
                ],
            },
            {
                id: "dsa-pointers-windows",
                name: "Two Pointers & Sliding Window",
                description: "Recognize sorted-input, moving-boundary, and variable-window problems.",
                sections: [
                    { id: "dsa-two-pointers", name: "Two-pointer problems", questions: ["Valid Palindrome", "3Sum", "Container With Most Water"] },
                    { id: "dsa-sliding-window", name: "Sliding-window problems", questions: ["Longest Substring Without Repeating Characters", "Minimum Window Substring", "Permutation in String"] },
                ],
            },
            {
                id: "dsa-structures",
                name: "Stacks, Queues & Linked Lists",
                description: "Practice state tracking, pointer updates, and common data-structure design questions.",
                sections: [
                    { id: "dsa-stacks", name: "Stacks and queues", questions: ["Valid Parentheses", "Min Stack", "Daily Temperatures"] },
                    { id: "dsa-linked-lists", name: "Linked lists", questions: ["Reverse Linked List", "Merge Two Sorted Lists", "LRU Cache"] },
                ],
            },
            {
                id: "dsa-trees-graphs",
                name: "Trees, Graphs & Dynamic Programming",
                description: "Use traversal, visited-state tracking, recurrence design, and complexity analysis.",
                sections: [
                    { id: "dsa-trees", name: "Trees", questions: ["Maximum Depth of Binary Tree", "Binary Tree Level Order Traversal", "Validate Binary Search Tree"] },
                    { id: "dsa-graphs", name: "Graphs", questions: ["Number of Islands", "Course Schedule", "Network Delay Time"] },
                    { id: "dsa-dp", name: "Dynamic programming", questions: ["Climbing Stairs", "House Robber", "Coin Change"] },
                ],
            },
        ],
    ),
    createCompactRoadmap(
        "system-design-interview-prep",
        "System Design Interview Prep",
        "A practical backend system-design path covering requirements, architecture trade-offs, reliability, and interview communication.",
        "🏗️",
        "violet",
        [
            {
                id: "sd-interview-method",
                name: "A Repeatable Interview Approach",
                description: "Structure an ambiguous prompt before drawing components.",
                sections: [
                    { id: "sd-requirements", name: "Requirements and APIs", questions: ["Clarify functional and non-functional requirements", "Estimate traffic, storage, and bandwidth", "Define API contracts and core data entities"] },
                    { id: "sd-communication", name: "Diagram and trade-offs", questions: ["Draw the high-level request flow", "Compare an alternative design and explain the trade-off"] },
                ],
            },
            {
                id: "sd-backend-building-blocks",
                name: "Backend Building Blocks",
                description: "Choose storage, caching, messaging, and service boundaries based on workload.",
                sections: [
                    { id: "sd-storage", name: "Databases and data modeling", questions: ["Choose relational or NoSQL storage", "Explain indexes and query trade-offs", "Describe partitioning and sharding"] },
                    { id: "sd-cache-queue", name: "Caching and asynchronous processing", questions: ["Design cache invalidation", "Decouple slow work with a message queue", "Make retries safe with idempotency"] },
                ],
            },
            {
                id: "sd-reliability",
                name: "Distributed Systems & Reliability",
                description: "Reason about failure modes, scaling, and consistency without overengineering.",
                sections: [
                    { id: "sd-consistency", name: "Consistency and concurrency", questions: ["Choose consistency expectations", "Prevent conflicting concurrent updates", "Explain the transactional outbox pattern"] },
                    { id: "sd-resilience", name: "Resilience and observability", questions: ["Design a rate limiter", "Apply timeouts, retries, and circuit breakers", "Select useful logs, metrics, and traces"] },
                ],
            },
            {
                id: "sd-design-practice",
                name: "Common Design Exercises",
                description: "Apply the method to representative backend interview prompts.",
                sections: [
                    { id: "sd-core-services", name: "Core services", questions: ["Design a URL shortener", "Design a notification service", "Design a distributed rate limiter"] },
                    { id: "sd-product-systems", name: "Product systems", questions: ["Design an order-processing workflow", "Design a real-time chat service", "Design a file-processing service"] },
                ],
            },
        ],
    ),
    JAVA_SPRING_ROADMAP,
    createCompactRoadmap(
        "genai-interview-prep",
        "GenAI Interview Prep",
        "Interview-focused preparation for LLM fundamentals, RAG, tool use, evaluation, and responsible backend integration.",
        "🤖",
        "violet",
        [
            {
                id: "genai-foundations",
                name: "LLM Fundamentals",
                description: "Explain what language models do and where their limitations matter.",
                sections: [
                    { id: "genai-models", name: "Models and inference", questions: ["Explain tokens and context windows", "Describe temperature and deterministic output", "Explain hallucinations and how to reduce their impact"] },
                ],
            },
            {
                id: "genai-prompts",
                name: "Prompting & Structured Output",
                description: "Make model requests testable and safer to consume from backend code.",
                sections: [
                    { id: "genai-prompting", name: "Prompt design", questions: ["Separate instructions, user input, and retrieved context", "Use examples to guide output", "Validate structured model output before using it"] },
                ],
            },
            {
                id: "genai-rag",
                name: "Retrieval-Augmented Generation",
                description: "Ground answers in private or changing knowledge sources.",
                sections: [
                    { id: "genai-retrieval", name: "Indexing and retrieval", questions: ["Explain embeddings and semantic search", "Choose a chunking strategy", "Walk through a RAG request"] },
                    { id: "genai-evaluation", name: "Quality and evaluation", questions: ["Return citations and handle insufficient evidence", "Evaluate retrieval separately from answer quality"] },
                ],
            },
            {
                id: "genai-production",
                name: "Tool Use, Evaluation & Safety",
                description: "Design AI features that can be measured, secured, and operated.",
                sections: [
                    { id: "genai-agents", name: "Tools and workflows", questions: ["Explain model tool calling", "Choose a fixed workflow or an agent", "Bound agent retries, cost, and permissions"] },
                    { id: "genai-safety", name: "Production safeguards", questions: ["Explain prompt injection risks", "Protect private data in prompts and logs", "Design timeouts, limits, and fallbacks"] },
                ],
            },
        ],
    ),
    createCompactRoadmap(
        "hr-behavioral-interview-prep",
        "HR & Behavioral Interview Prep",
        "Prepare for recruiter screens and behavioral rounds with adaptable frameworks and honest, experience-based practice.",
        "💬",
        "rose",
        [
            {
                id: "hr-screening",
                name: "Recruiter & First-Round Screens",
                description: "Answer common screening questions clearly and concisely.",
                sections: [
                    { id: "hr-introduction", name: "Introduction and motivation", questions: ["Tell me about yourself", "Why are you looking to change jobs?", "Why do you want to work here?", "What are you looking for in your next role?"] },
                    { id: "hr-experience", name: "Experience and project discussion", questions: ["What do you work on in your current role?", "Walk me through a backend project you contributed to", "What contribution are you proud of?"] },
                ],
            },
            {
                id: "hr-behavioral",
                name: "Behavioral Answer Frameworks",
                description: "Build specific answers from real examples rather than memorized claims.",
                sections: [
                    { id: "hr-star", name: "STAR storytelling", questions: ["Use STAR: Situation, Task, Action, Result", "Describe a time you took ownership", "Tell me about a disagreement and how you resolved it"] },
                    { id: "hr-growth", name: "Feedback and growth", questions: ["Tell me about a mistake and what you learned", "Describe feedback you acted on", "What skill are you actively improving?"] },
                ],
            },
            {
                id: "hr-backend-scenarios",
                name: "Backend Engineer Scenarios",
                description: "Connect behavioral answers to realistic Java service work.",
                sections: [
                    { id: "hr-scenarios", name: "Incidents and delivery", questions: ["Describe a production issue you helped investigate", "How do you balance delivery speed and quality?", "What do you do when requirements are unclear?"] },
                ],
            },
            {
                id: "hr-logistics",
                name: "Compensation & Logistics",
                description: "Prepare direct and professional answers for practical screening topics.",
                sections: [
                    { id: "hr-practical", name: "Practical questions", questions: ["What is your notice period?", "What are your compensation expectations?", "Are you open to the role location or work arrangement?"] },
                ],
            },
            {
                id: "hr-questions",
                name: "Questions to Ask the Interviewer",
                description: "Learn whether the role and team fit your goals.",
                sections: [
                    { id: "hr-ask", name: "Thoughtful questions", questions: ["What would success look like in the first six months?", "What backend challenges is the team focused on?", "How does the team review code and support learning?"] },
                ],
            },
        ],
    ),
];
