import type { Problem, Roadmap, Topic } from "../lib/types";

interface CurriculumSection {
    id: string;
    name: string;
    tasks: string[];
}

interface CurriculumModule {
    id: string;
    name: string;
    duration: string;
    description: string;
    sections: CurriculumSection[];
}

function createModuleTopic(module: CurriculumModule): Topic {
    return {
        id: module.id,
        name: module.name,
        description: `${module.description} Course time: ${module.duration}.`,
        status: "not-started",
        notes: "",
        subtopics: module.sections.map((section) => ({
            id: `${module.id}-${section.id}`,
            name: section.name,
            status: "not-started",
            notes: "",
            problems: section.tasks.map(
                (name, index): Problem => ({
                    id: `${module.id}-${section.id}-${index + 1}`,
                    name,
                    difficulty: "medium",
                    status: "not-started",
                    notes: "",
                }),
            ),
        })),
    };
}

const curriculum: CurriculumModule[] = [
    {
        id: "java-streams-m01",
        name: "Module 01: Core Functional Interfaces & Method References",
        duration: "45 min",
        description:
            "Master the functional building blocks behind every Java Stream operation.",
        sections: [
            {
                id: "functional-interfaces",
                name: "Predicate, Function, Consumer, and Supplier",
                tasks: [
                    "Distinguish Predicate<T>, Function<T, R>, Consumer<T>, and Supplier<T> by input/output signatures.",
                    "Chain predicates using .and(), .or(), and .negate() for readable filtering rules.",
                    "Use primitive specializations (IntPredicate, ToDoubleFunction, IntConsumer) to avoid autoboxing overhead.",
                ],
            },
            {
                id: "method-references",
                name: "Method references (::) and lambdas",
                tasks: [
                    "Convert single-call lambdas into static, bound instance, unbound instance, and constructor references.",
                    "Explain why Product::getName works as an unbound instance reference on a Stream<Product>.",
                    "Identify cases where overloaded methods or multi-step transformations require an explicit lambda.",
                ],
            },
        ],
    },
    {
        id: "java-streams-m02",
        name: "Module 02: Stream Pipeline Mechanics & Intermediate Operations",
        duration: "1 hr 15 min",
        description:
            "Understand lazy evaluation, stateless vs. stateful intermediate ops, and ordering.",
        sections: [
            {
                id: "pipeline-lifecycle",
                name: "Source, intermediate, and terminal stages",
                tasks: [
                    "Create streams from Collections, Arrays.stream(), Stream.of(), and String.chars().",
                    "Trace lazy execution order to see why intermediate operations do not run until a terminal op is invoked.",
                    "Recognize single-use stream consumption and avoid IllegalStateException on reused streams.",
                ],
            },
            {
                id: "filtering-mapping-sorting",
                name: "filter, map, distinct, sorted, limit, and skip",
                tasks: [
                    "Order filter() and limit() before expensive map() or sorted() steps to minimize work.",
                    "Build multi-key comparators using Comparator.comparing(), .reversed(), and .thenComparing().",
                    "Leverage TimSort stability in Stream.sorted() to preserve original encounter order on ties.",
                ],
            },
        ],
    },
    {
        id: "java-streams-m03",
        name: "Module 03: Short-Circuiting, Optionals & Basic Reductions",
        duration: "50 min",
        description:
            "Safely extract single elements, booleans, and aggregated primitives without NullPointerExceptions.",
        sections: [
            {
                id: "matching-finding",
                name: "findFirst, findAny, anyMatch, allMatch, and noneMatch",
                tasks: [
                    "Use findFirst() with .map() and .orElse() / .orElseThrow() instead of manual Optional.isPresent() checks.",
                    "Implement a functional primality or validation check using IntStream.rangeClosed().noneMatch().",
                    "Compare findFirst() vs. findAny() behavior in sequential and parallel streams.",
                ],
            },
            {
                id: "reductions-joining",
                name: "reduce(), primitive summary stats, and Collectors.joining()",
                tasks: [
                    "Replace manual string concatenation in .reduce() with Collectors.joining(delimiter, prefix, suffix).",
                    "Use mapToInt() / mapToDouble() with .sum(), .average(), and .summaryStatistics().",
                    "Write an associative identity + accumulator + combiner reduction when folding into custom structures.",
                ],
            },
        ],
    },
    {
        id: "java-streams-m04",
        name: "Module 04: Flattening Nested Structures with flatMap",
        duration: "1 hr 10 min",
        description:
            "Transform 1-to-many relationships, nested lists, and tokenized strings into flat streams.",
        sections: [
            {
                id: "flatmap-fundamentals",
                name: "map vs. flatMap transformations",
                tasks: [
                    "Contrast Stream<List<T>> produced by map() against flattened Stream<T> produced by flatMap().",
                    'Split sentences into normalized lowercase words using flatMap(s -> Arrays.stream(s.split("\\\\s+"))).',
                    "Flatten parent-child domain models (e.g., Order -> OrderItems) while preserving parent filter criteria.",
                ],
            },
            {
                id: "char-and-primitive-streams",
                name: "Character streams and boxing conversions",
                tasks: [
                    "Convert String.chars() IntStream into Stream<Character> via .mapToObj(c -> (char) c).",
                    "Switch cleanly between primitive streams (IntStream) and object streams using .boxed() and .mapToInt().",
                ],
            },
        ],
    },
    {
        id: "java-streams-m05",
        name: "Module 05: Grouping, Partitioning & Map Collectors",
        duration: "1 hr 45 min",
        description:
            "Master Collectors.groupingBy, partitioningBy, and toMap with collision handling.",
        sections: [
            {
                id: "grouping-partitioning",
                name: "groupingBy and partitioningBy",
                tasks: [
                    "Group domain objects by key using Collectors.groupingBy(classifier).",
                    "Pass LinkedHashMap::new into 3-arg groupingBy(classifier, mapFactory, downstream) to preserve insertion order.",
                    "Split elements into true/false buckets using Collectors.partitioningBy(predicate).",
                ],
            },
            {
                id: "to-map-collisions",
                name: "Collectors.toMap and duplicate key resolution",
                tasks: [
                    "Build lookup maps with Collectors.toMap(keyMapper, valueMapper) and diagnose IllegalStateException on duplicate keys.",
                    "Resolve key collisions using the 3-arg merge function (existing, replacement) -> winner.",
                    "Specify a custom map supplier in 4-arg Collectors.toMap() when sorted or insertion-ordered keys are required.",
                ],
            },
        ],
    },
    {
        id: "java-streams-m06",
        name: "Module 06: Advanced Downstream Collectors & Multi-Pass Patterns",
        duration: "2 hr 0 min",
        description:
            "Compose nested collectors for top-N per group, revenue aggregation, and single-pass dual metrics.",
        sections: [
            {
                id: "aggregation-downstreams",
                name: "counting, summing, averaging, and maxBy/minBy",
                tasks: [
                    "Compute per-group counts, sums, and averages using counting(), summingDouble(), and averagingDouble().",
                    "Find the extreme element per group using Collectors.maxBy(comparator) and minBy(comparator).",
                    "Sort Map.Entry streams by value descending and key ascending to extract Top-N rankings.",
                ],
            },
            {
                id: "collecting-and-then",
                name: "Post-processing with Collectors.collectingAndThen",
                tasks: [
                    "Unwrap Optional results inside groupingBy using collectingAndThen(maxBy(...), Optional::get).",
                    "Apply sort, limit, and mapping transformations per group via collectingAndThen(toList(), list -> ...).",
                    "Use Collectors.mapping() inside groupingBy to collect transformed properties directly into a Set or List.",
                ],
            },
            {
                id: "teeing-and-parallel",
                name: "Single-pass Collectors.teeing & parallel stream safety",
                tasks: [
                    "Compute two aggregations (e.g., min and max) in one stream pass using Java 12+ Collectors.teeing().",
                    "Handle empty stream edge cases safely inside teeing merger functions.",
                    "Identify stateless, non-interfering operations required before enabling .parallelStream().",
                ],
            },
        ],
    },
];

export const JAVA_STREAMS_ROADMAP: Roadmap = {
    id: "java-8-streams-mastery",
    name: "Java 8+ Streams & Collectors Mastery",
    description:
        "A structured progression from functional interfaces and stream pipelines to flatMap, multi-level groupingBy, downstream collectors, and single-pass aggregations.",
    emoji: "☕",
    type: "predefined",
    duration: "6 modules",
    color: "amber",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    topics: curriculum.map(createModuleTopic),
};
