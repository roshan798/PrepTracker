import type { Problem, Roadmap, Topic } from '../lib/types';

interface CurriculumSection {
  id: string;
  name: string;
  tasks: {
    name: string;
    notes?: string;
    difficulty?: Problem['difficulty'];
  }[];
}

interface CurriculumModule {
  id: string;
  name: string;
  duration: string;
  description: string;
  sections: CurriculumSection[];
  notes?: string;
}

function createModuleTopic(module: CurriculumModule): Topic {
  return {
    id: module.id,
    name: module.name,
    description: `${module.description} Suggested study time: ${module.duration}.`,
    status: 'not-started',
    notes: module.notes ?? '',
    subtopics: module.sections.map(section => ({
      id: `${module.id}-${section.id}`,
      name: section.name,
      status: 'not-started',
      notes: '',
      problems: section.tasks.map((task, index): Problem => ({
        id: `${module.id}-${section.id}-${index + 1}`,
        name: task.name,
        difficulty: task.difficulty ?? 'medium',
        status: 'not-started',
        notes: task.notes ?? '',
      })),
    })),
  };
}

const curriculum: CurriculumModule[] = [
  {
    id: 'java-v2-m01',
    name: 'Module 01: Java language foundations and OOP',
    duration: '5–7 hours',
    description: 'Refresh the Java language model and build precise explanations of object-oriented programming, object identity, strings, exceptions, and language keywords.',
    sections: [
      {
        id: 'language-basics',
        name: 'Java language, compilation, and execution',
        tasks: [
          { name: 'Explain JDK, JRE, and JVM and how they relate to compiling and running a Java program.', notes: 'Optional tricky HR/interviewer questions: Is Java compiled or interpreted? What exactly is bytecode? Can bytecode run on any operating system? What happens between running java MyClass and the main method executing?' },
          { name: 'Trace source code through javac, bytecode generation, class loading, verification, and execution.', notes: 'Optional tricky questions: Does the JVM execute bytecode directly? What is JIT compilation? What is the difference between compile-time and runtime errors?' },
          { name: 'Explain primitive types, wrapper classes, widening, narrowing, autoboxing, and unboxing.', notes: 'Optional tricky questions: Why can Integer a = null cause NullPointerException during arithmetic? What is the difference between int and Integer? What can go wrong when comparing wrapper objects with ==?' },
          { name: 'Understand pass-by-value in Java, including how object references are passed by value.', notes: 'Optional tricky questions: Is Java pass-by-reference? Can a method swap two object references? Can a method mutate an object passed to it?' },
          { name: 'Explain packages, imports, access modifiers, and classpath at a practical level.', notes: 'Optional tricky questions: What is the default access modifier? Can a protected member be accessed outside its package? What is the difference between package-private and protected?' },
        ],
      },
      {
        id: 'oop',
        name: 'Object-oriented programming',
        tasks: [
          { name: 'Explain encapsulation and implement it with private state and controlled methods.', notes: 'Optional tricky questions: Are getters and setters alone sufficient for encapsulation? How would you protect an object from invalid state?' },
          { name: 'Explain inheritance, composition, and when composition is preferable.', notes: 'Optional tricky questions: Why does Java not support multiple class inheritance? How can multiple behaviors be composed? What is the fragile base-class problem?' },
          { name: 'Explain compile-time and runtime polymorphism with method overloading and overriding.', notes: 'Optional tricky questions: Can static methods be overridden? Can private methods be overridden? Which method is selected when overloaded methods receive null?' },
          { name: 'Explain abstraction using abstract classes and interfaces.', notes: 'Optional tricky questions: When would you choose an abstract class over an interface? Can an abstract class have a constructor? Can an interface contain state?' },
          { name: 'Understand constructors, constructor chaining, initialization order, this, and super.', notes: 'Optional tricky questions: What is the order of static and instance initialization? Can a constructor be inherited? What happens if a constructor throws an exception?' },
          { name: 'Apply SOLID principles to a small service-oriented Java example.', notes: 'Optional tricky questions: Explain Single Responsibility and Dependency Inversion using a real backend example. Can following SOLID be taken too far?' },
        ],
      },
      {
        id: 'object-string-exceptions',
        name: 'Object contract, strings, and exceptions',
        tasks: [
          { name: 'Explain Object methods: equals(), hashCode(), toString(), getClass(), and clone() at a high level.', notes: 'Optional tricky questions: What contract must equals() obey? Why must equal objects have equal hash codes? Is the default clone() deep or shallow?' },
          { name: 'Implement equals() and hashCode() correctly for a value object.', notes: 'Optional tricky questions: What happens if a key is mutated after insertion into HashMap? Why is symmetry important in equals()?' },
          { name: 'Explain String immutability, the string pool, interning, and StringBuilder vs StringBuffer.', notes: 'Optional tricky questions: What is the output of new String(\"x\") == \"x\"? Why is String immutable useful for security and caching? When does compile-time concatenation happen?' },
          { name: 'Differentiate checked exceptions, unchecked exceptions, and Errors.', notes: 'Optional tricky questions: Should every exception be caught? Can a method override declare broader checked exceptions? When should you create a custom exception?' },
          { name: 'Design exception handling that preserves context and does not swallow failures.', notes: 'Optional tricky questions: What is the danger of catch (Exception e) with an empty body? What is try-with-resources? What is a suppressed exception?' },
          { name: 'Explain final, finally, and finalize, and understand why finalize should not be used.', notes: 'Optional tricky questions: Does finally always execute? Can finally change a return value? What happens if System.exit() is called inside try?' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m02',
    name: 'Module 02: Collections Framework and generics',
    duration: '7–9 hours',
    description: 'Understand collection contracts and implementations, with special attention to HashMap internals, ordering, equality, complexity, and safe generic APIs.',
    sections: [
      {
        id: 'collection-hierarchy',
        name: 'Collections hierarchy and core interfaces',
        tasks: [
          { name: 'Draw the Collection hierarchy and distinguish Collection, List, Set, Queue, Deque, and Map.', notes: 'Optional tricky questions: Why is Map not a subtype of Collection? What is the difference between Iterable and Iterator? Can a collection contain null?' },
          { name: 'Compare ArrayList and LinkedList for lookup, insertion, deletion, memory, and iteration.', notes: 'Optional tricky questions: Is LinkedList always better for frequent insertion? What is the actual cost of inserting at an arbitrary index? Why is ArrayList often faster in practice?' },
          { name: 'Compare HashSet, LinkedHashSet, and TreeSet.', notes: 'Optional tricky questions: How does HashSet detect duplicates? What happens when a TreeSet receives non-comparable objects? Can a comparator be inconsistent with equals()?' },
          { name: 'Compare HashMap, LinkedHashMap, TreeMap, and Hashtable.', notes: 'Optional tricky questions: Does HashMap preserve insertion order? Is Hashtable synchronized? How does TreeMap find keys?' },
          { name: 'Choose Queue, Deque, ArrayDeque, and PriorityQueue for appropriate use cases.', notes: 'Optional tricky questions: Why is ArrayDeque often preferred over Stack? Does PriorityQueue iterate in sorted order? What does poll() return when empty?' },
          { name: 'Use Iterator, ListIterator, Comparable, and Comparator correctly.', notes: 'Optional tricky questions: What causes ConcurrentModificationException? Is fail-fast behavior guaranteed? How do comparator chaining and null handling work?' },
        ],
      },
      {
        id: 'hashmap-internals',
        name: 'HashMap internals and contracts',
        tasks: [
          { name: 'Trace put() and get() conceptually: hash calculation, bucket selection, collision handling, and equality checks.', notes: 'Optional tricky questions: Why does HashMap use hash spreading? Does it use hashCode() alone to identify a key? What happens when two keys have the same hash?' },
          { name: 'Explain capacity, load factor, threshold, resizing, and rehashing.', notes: 'Optional tricky questions: What is the default load factor? Why is resizing expensive? Why should initial capacity sometimes be chosen deliberately?' },
          { name: 'Explain collision handling and treeification in modern HashMap implementations.', notes: 'Optional tricky questions: Under what conditions can a bucket become a tree? Why does Java use a red-black tree? Is treeification guaranteed for every collision?' },
          { name: 'Explain why mutable keys are dangerous and implement immutable key classes.', notes: 'Optional tricky questions: What happens if a key field used by hashCode() changes after put()? Can a record be a good map key?' },
          { name: 'Compare HashMap and ConcurrentHashMap, including concurrency behavior and null restrictions.', notes: 'Optional tricky questions: Why does ConcurrentHashMap disallow null keys and values? Is a compound read-modify-write operation automatically atomic?' },
          { name: 'Estimate time complexity for common operations and explain why average O(1) is not a universal guarantee.', notes: 'Optional tricky questions: What is the worst-case lookup complexity? How do poor hash functions affect performance?' },
        ],
      },
      {
        id: 'generics',
        name: 'Generics and type safety',
        tasks: [
          { name: 'Use generic classes, methods, bounded type parameters, and multiple bounds.', notes: 'Optional tricky questions: Why can generic types not be primitive types? What is type erasure? Can a generic method declare its own type parameter?' },
          { name: 'Explain PECS: Producer Extends, Consumer Super.', notes: 'Optional tricky questions: Why can List<Integer> not be assigned to List<Number>? When should you use List<? extends Number> versus List<? super Integer>?' },
          { name: 'Understand wildcards, invariance, raw types, and heap pollution.', notes: 'Optional tricky questions: What is a wildcard capture? Why are generic arrays restricted? What risk comes from raw types?' },
          { name: 'Use bounded wildcards to design flexible collection utility methods.', notes: 'Optional tricky questions: Can you add to a List<? extends Number>? Why can you add null? How does the compiler reason about the unknown type?' },
        ],
      },
      {
        id: 'collections-practice',
        name: 'Collections coding practice',
        tasks: [
          { name: 'Find the first non-repeating character using LinkedHashMap or an ordered frequency structure.', notes: 'Explain why ordering matters and compare a two-pass frequency map approach.' },
          { name: 'Group employees by department and calculate average salary using Map and Streams.', notes: 'Optional tricky question: How would you handle null departments and empty groups?' },
          { name: 'Implement an LRU cache using LinkedHashMap and explain access-order mode.', notes: 'Optional tricky question: What is removeEldestEntry() and what limitations would this simple cache have in a concurrent application?' },
          { name: 'Find duplicates, frequencies, intersections, and top-K elements using collections.', notes: 'Explain time and space complexity and identify when a heap is preferable to sorting.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m03',
    name: 'Module 03: Java 8+ functional programming and modern Java',
    duration: '6–8 hours',
    description: 'Become fluent with lambdas, functional interfaces, streams, collectors, Optional, and modern Java language features used in backend code.',
    sections: [
      {
        id: 'functional-basics',
        name: 'Lambdas and functional interfaces',
        tasks: [
          { name: 'Explain functional interfaces and the single abstract method rule.', notes: 'Optional tricky questions: Can a functional interface contain default and static methods? Does Object method redeclaration count as an abstract method?' },
          { name: 'Use Predicate, Function, Consumer, Supplier, BiFunction, and their primitive specializations.', notes: 'Optional tricky questions: Why use IntPredicate or ToIntFunction? What is the difference between Function<T,R> and Consumer<T>?' },
          { name: 'Compose functions with andThen() and compose(), and predicates with and(), or(), and negate().', notes: 'Optional tricky questions: What is the execution order of compose() and andThen()? What happens if one composed function throws?' },
          { name: 'Explain lambda syntax, effectively final variables, and variable capture.', notes: 'Optional tricky questions: Why must captured local variables be effectively final? Can a lambda modify an instance field?' },
          { name: 'Use method references for static methods, bound/unbound instance methods, and constructors.', notes: 'Optional tricky questions: When is a method reference ambiguous? How do overloaded methods affect target-type resolution?' },
        ],
      },
      {
        id: 'streams',
        name: 'Stream API and execution model',
        tasks: [
          { name: 'Distinguish collections from streams and explain lazy intermediate operations.', notes: 'Optional tricky questions: Does filter() execute immediately? What triggers a stream pipeline? Can a stream be reused?' },
          { name: 'Use filter, map, flatMap, distinct, sorted, limit, skip, peek, and mapToInt.', notes: 'Optional tricky questions: What is the difference between map() and flatMap()? Is peek() intended for business logic? How does distinct() determine equality?' },
          { name: 'Use terminal operations: collect, reduce, count, min, max, anyMatch, allMatch, noneMatch, findFirst, and findAny.', notes: 'Optional tricky questions: What is the difference between reduce() and collect()? What happens when findFirst() is used on an unordered parallel stream?' },
          { name: 'Use Collectors: groupingBy, partitioningBy, mapping, filtering, counting, joining, and toMap.', notes: 'Optional tricky questions: What happens when toMap() sees duplicate keys? How can a downstream collector be composed?' },
          { name: 'Explain parallel streams, fork/join execution, ordering, and when parallelism can hurt.', notes: 'Optional tricky questions: Are parallel streams always faster? Which thread pool do they commonly use? What can go wrong with shared mutable state?' },
          { name: 'Avoid side effects and understand stream non-interference and stateless behavioral parameters.', notes: 'Optional tricky questions: Why is modifying the source collection during a stream pipeline unsafe? Can forEach() safely update a shared ArrayList?' },
        ],
      },
      {
        id: 'optional-modern-java',
        name: 'Optional and modern Java features',
        tasks: [
          { name: 'Use Optional with map, flatMap, filter, orElse, orElseGet, orElseThrow, and ifPresent.', notes: 'Optional tricky questions: What is the difference between orElse() and orElseGet()? Should Optional be used for entity fields or method parameters?' },
          { name: 'Explain records, sealed classes, switch expressions, text blocks, and pattern matching at a version-aware level.', notes: 'Optional tricky questions: Are records deeply immutable? Can a record extend another class? Why would you use a sealed hierarchy?' },
          { name: 'Understand var, local type inference, and its readability constraints.', notes: 'Optional tricky questions: Can var be used for fields or method parameters? Can var be initialized with null?' },
          { name: 'Review Java 17 and Java 21 features relevant to backend development.', notes: 'Optional tricky questions: What is a virtual thread? How is it different from a platform thread? Does virtual threading make CPU-bound work faster?' },
        ],
      },
      {
        id: 'stream-coding',
        name: 'Stream API interview exercises',
        tasks: [
          { name: 'Find the second-highest distinct salary from an employee list.', notes: 'Explain behavior when there are fewer than two distinct salaries and when salaries are null.' },
          { name: 'Group employees by department and find the highest-paid employee in each department.', notes: 'Compare groupingBy with toMap and explain tie-handling.' },
          { name: 'Convert a list to a map while handling duplicate keys explicitly.', notes: 'Explain the merge function and why silently overwriting values can be a bug.' },
          { name: 'Flatten nested lists, count word frequencies, and find common elements between collections.', notes: 'Explain map versus flatMap and discuss complexity.' },
          { name: 'Partition transactions into valid and invalid groups and summarize each group.', notes: 'Explain partitioningBy versus groupingBy.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m04',
    name: 'Module 04: Multithreading and concurrency',
    duration: '7–9 hours',
    description: 'Understand thread safety, Java memory visibility, synchronization, executors, futures, concurrent collections, and practical concurrency design.',
    sections: [
      {
        id: 'thread-fundamentals',
        name: 'Threads and lifecycle',
        tasks: [
          { name: 'Explain process vs thread and the Java thread lifecycle.', notes: 'Optional tricky questions: Is RUNNABLE the same as actually running? What is the difference between BLOCKED, WAITING, and TIMED_WAITING?' },
          { name: 'Create tasks with Thread, Runnable, and Callable and compare their roles.', notes: 'Optional tricky questions: Why is implementing Runnable generally preferred to extending Thread? How does Callable return a result?' },
          { name: 'Explain start() versus run() and thread interruption.', notes: 'Optional tricky questions: What happens if run() is called directly? Does interrupt() forcibly stop a thread? How should InterruptedException be handled?' },
          { name: 'Use wait(), notify(), and notifyAll() with correct monitor ownership and condition loops.', notes: 'Optional tricky questions: Why must wait() be called while holding the monitor? Why should wait() be used in a while loop rather than if?' },
        ],
      },
      {
        id: 'synchronization-memory',
        name: 'Synchronization and Java Memory Model',
        tasks: [
          { name: 'Explain race conditions, critical sections, atomicity, visibility, and ordering.', notes: 'Optional tricky questions: Can a race condition occur with one line of code? What is a happens-before relationship?' },
          { name: 'Use synchronized methods and blocks and explain intrinsic locks and reentrancy.', notes: 'Optional tricky questions: Are static synchronized and instance synchronized methods locking the same monitor? Can synchronized methods be reentrant?' },
          { name: 'Explain volatile and the visibility guarantees it provides.', notes: 'Optional tricky questions: Does volatile make count++ atomic? When is volatile sufficient? What is instruction reordering?' },
          { name: 'Use AtomicInteger and compare-and-set operations for lock-free updates.', notes: 'Optional tricky questions: What is CAS? What is the ABA problem? When might atomic classes be preferable to synchronized?' },
          { name: 'Explain deadlock, livelock, starvation, and strategies to prevent them.', notes: 'Optional tricky questions: How can you diagnose a deadlock thread dump? What is lock ordering? Is a timeout enough to prevent every deadlock?' },
        ],
      },
      {
        id: 'executors-futures',
        name: 'Executors and asynchronous programming',
        tasks: [
          { name: 'Use ExecutorService, submit(), execute(), shutdown(), and awaitTermination().', notes: 'Optional tricky questions: What is the difference between submit() and execute()? What happens if shutdownNow() is called?' },
          { name: 'Explain ThreadPoolExecutor core size, maximum size, queue, keep-alive time, and rejection policies.', notes: 'Optional tricky questions: Why can an unbounded queue prevent the pool from growing beyond corePoolSize? How do you size a pool for I/O-bound versus CPU-bound work?' },
          { name: 'Compare Future and CompletableFuture and compose asynchronous stages.', notes: 'Optional tricky questions: What is the difference between thenApply() and thenCompose()? What is the difference between thenApply() and thenApplyAsync()?' },
          { name: 'Use exceptionally(), handle(), whenComplete(), allOf(), and anyOf() for failure and coordination.', notes: 'Optional tricky questions: Which methods transform the result? Which observe completion? How do exceptions propagate through a chain?' },
          { name: 'Understand ForkJoinPool and work-stealing at a high level.', notes: 'Optional tricky questions: What is work stealing? Why can blocking operations be problematic in a common pool?' },
        ],
      },
      {
        id: 'concurrent-utilities',
        name: 'Concurrent utilities and practical design',
        tasks: [
          { name: 'Compare ConcurrentHashMap, synchronized collections, and immutable collections.', notes: 'Optional tricky questions: Does ConcurrentHashMap lock the entire map? Is iteration weakly consistent? Does a thread-safe map make its mutable values thread-safe?' },
          { name: 'Use CountDownLatch, CyclicBarrier, Semaphore, and BlockingQueue.', notes: 'Optional tricky questions: Can CountDownLatch be reset? How does CyclicBarrier differ? What does a semaphore permit represent?' },
          { name: 'Design a bounded producer-consumer workflow using BlockingQueue.', notes: 'Explain backpressure, queue capacity, shutdown signaling, and handling worker failures.' },
          { name: 'Identify thread-safety concerns in singleton services and shared application state.', notes: 'Optional tricky questions: Are Spring singleton beans thread-safe by default? Why should request-specific mutable data not be stored in singleton fields?' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m05',
    name: 'Module 05: JVM internals, memory management, and performance',
    duration: '5–7 hours',
    description: 'Build an operational understanding of class loading, runtime memory areas, garbage collection, memory leaks, and performance diagnosis.',
    sections: [
      {
        id: 'jvm-architecture',
        name: 'JVM architecture and class loading',
        tasks: [
          { name: 'Explain class loaders, parent delegation, loading, linking, and initialization.', notes: 'Optional tricky questions: What is parent delegation? Why is it useful? Can two class loaders load classes with the same fully qualified name and still produce different runtime types?' },
          { name: 'Describe heap, Java stacks, program counter, native method stack, and metaspace.', notes: 'Optional tricky questions: Where are objects allocated? Where are local variables stored? Is the stack shared between threads?' },
          { name: 'Explain class initialization order and static initialization.', notes: 'Optional tricky questions: When is a class initialized? Does declaring a static final compile-time constant trigger initialization?' },
        ],
      },
      {
        id: 'gc-memory',
        name: 'Garbage collection and memory problems',
        tasks: [
          { name: 'Explain reachability, object eligibility for collection, and common GC concepts.', notes: 'Optional tricky questions: Can System.gc() force collection? What are strong, soft, weak, and phantom references?' },
          { name: 'Understand young and old generation concepts and compare common garbage collectors at a high level.', notes: 'Optional tricky questions: What is a stop-the-world pause? What is the purpose of generational collection? When might low latency matter more than throughput?' },
          { name: 'Differentiate memory leak, OutOfMemoryError, and StackOverflowError.', notes: 'Optional tricky questions: Can Java applications have memory leaks despite garbage collection? What causes deep-recursion stack overflow?' },
          { name: 'Recognize common leak sources such as static collections, listeners, caches, and ThreadLocal misuse.', notes: 'Optional tricky questions: Why can ThreadLocal leak in thread pools? How should ThreadLocal values be cleaned up?' },
        ],
      },
      {
        id: 'diagnostics',
        name: 'Diagnostics and performance basics',
        tasks: [
          { name: 'Read a thread dump and identify blocked threads, deadlocks, and thread pool saturation.', notes: 'Practice identifying thread states and lock ownership rather than memorizing a tool output.' },
          { name: 'Understand heap dumps, allocation profiling, GC logs, and basic JVM metrics.', notes: 'Optional tricky questions: Which evidence would you collect for rising heap usage? How do you distinguish high allocation rate from a retained-memory leak?' },
          { name: 'Explain JIT compilation, warm-up, and why microbenchmarks can mislead.', notes: 'Optional tricky questions: Why can the first request be slower? Why is System.nanoTime() in a simple loop not a reliable benchmark?' },
          { name: 'Review practical JVM options for heap sizing, diagnostics, and container deployments.', notes: 'Avoid memorizing flags without knowing the symptom and trade-off they address.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m06',
    name: 'Module 06: Spring Framework core and dependency injection',
    duration: '7–9 hours',
    description: 'Understand the Spring container, bean creation and lifecycle, dependency injection, configuration, scopes, and the proxy-based foundations used by Spring features.',
    sections: [
      {
        id: 'ioc-di',
        name: 'IoC, dependency injection, and bean registration',
        tasks: [
          { name: 'Explain Inversion of Control and Dependency Injection with a framework-independent example.', notes: 'Optional tricky questions: What control is inverted? Is DI the same as IoC? What problem does constructor injection solve?' },
          { name: 'Compare BeanFactory and ApplicationContext.', notes: 'Optional tricky questions: What extra services does ApplicationContext provide? Are singleton beans created eagerly or lazily by default?' },
          { name: 'Understand component scanning and @Component, @Service, @Repository, and @Controller.', notes: 'Optional tricky questions: Are these annotations interchangeable? What additional exception-translation behavior is associated with @Repository?' },
          { name: 'Register beans with @Configuration and @Bean and understand configuration class proxying.', notes: 'Optional tricky questions: What is the difference between @Bean and @Component? What changes when proxyBeanMethods is false?' },
          { name: 'Prefer constructor injection and compare @Autowired, @Qualifier, and @Primary.', notes: 'Optional tricky questions: What happens with multiple candidates? Is @Autowired required for a single constructor? Why can field injection make testing harder?' },
          { name: 'Resolve bean ambiguity and understand circular dependencies and why they are usually a design smell.', notes: 'Optional tricky questions: Why can constructor-based circular dependencies fail? Should @Lazy be used as a default fix?' },
        ],
      },
      {
        id: 'bean-lifecycle-scopes',
        name: 'Bean lifecycle, scopes, and configuration',
        tasks: [
          { name: 'Trace bean instantiation, dependency population, aware callbacks, post-processors, initialization, and destruction.', notes: 'Optional tricky questions: Where do BeanPostProcessors fit? What is the difference between @PostConstruct and InitializingBean?' },
          { name: 'Compare singleton, prototype, request, session, and application scopes.', notes: 'Optional tricky questions: Is Spring singleton the same as the GoF singleton? Who destroys prototype beans? How can a singleton use a prototype dependency correctly?' },
          { name: 'Use @Profile, @PropertySource, @Value, and type-safe configuration properties.', notes: 'Optional tricky questions: What is the benefit of @ConfigurationProperties over many @Value annotations? How are profiles activated?' },
          { name: 'Understand environment-specific configuration and externalized configuration.', notes: 'Optional tricky questions: Why should secrets not be committed in application.yml? How would you override a property in a deployment environment?' },
        ],
      },
      {
        id: 'spring-container',
        name: 'Spring container behavior and design',
        tasks: [
          { name: 'Explain BeanFactoryPostProcessor vs BeanPostProcessor.', notes: 'Optional tricky questions: Which one works on bean definitions and which one works on bean instances? Give an example of each.' },
          { name: 'Understand ApplicationContext events and application event listeners.', notes: 'Optional tricky questions: Are Spring application events synchronous by default? What changes when an async event multicaster is configured?' },
          { name: 'Explain why singleton Spring beans should normally be stateless and thread-safe.', notes: 'Optional tricky questions: Does Spring synchronize every method on a singleton bean? Where should per-request state live?' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m07',
    name: 'Module 07: Spring AOP and cross-cutting concerns',
    duration: '4–6 hours',
    description: 'Learn Spring AOP as a core Spring concept and understand how proxy-based interception supports transactions, logging, auditing, and other cross-cutting concerns.',
    sections: [
      {
        id: 'aop-fundamentals',
        name: 'AOP concepts and terminology',
        tasks: [
          { name: 'Explain Aspect-Oriented Programming and identify cross-cutting concerns.', notes: 'Optional tricky questions: Why not put logging and auditing logic in every service method? What is the difference between a core concern and a cross-cutting concern?' },
          { name: 'Define aspect, join point, pointcut, advice, target object, and weaving.', notes: 'Optional tricky questions: Which join points does Spring AOP support? How does Spring AOP differ from full AspectJ weaving?' },
          { name: 'Compare @Before, @After, @AfterReturning, @AfterThrowing, and @Around advice.', notes: 'Optional tricky questions: Which advice can control whether the target method proceeds? What happens if @After advice runs after an exception?' },
          { name: 'Write pointcut expressions using execution(), within(), @annotation, and bean() where appropriate.', notes: 'Optional tricky questions: How would you target all service methods? How would you target methods carrying a custom annotation?' },
        ],
      },
      {
        id: 'proxy-internals',
        name: 'Spring AOP proxies and limitations',
        tasks: [
          { name: 'Compare JDK dynamic proxies and CGLIB subclass proxies.', notes: 'Optional tricky questions: When does Spring use a JDK proxy? What limitations apply to final classes and final methods with subclass proxies?' },
          { name: 'Explain proxy-based interception and the self-invocation problem.', notes: 'Optional tricky questions: Why might an annotated method call another annotated method on this and bypass advice? What are maintainable ways to address it?' },
          { name: 'Understand proxy boundaries, method visibility, and proxy exposure at a high level.', notes: 'Optional tricky questions: Why might private methods not be intercepted by proxy-based Spring AOP? Does a call from outside the bean behave differently from an internal call?' },
          { name: 'Connect Spring AOP concepts to @Transactional and other proxy-backed infrastructure.', notes: 'Optional tricky questions: Why might @Transactional appear not to work? What happens if an exception is caught and not rethrown inside a transactional method?' },
        ],
      },
      {
        id: 'aop-practice',
        name: 'AOP practical implementation',
        tasks: [
          { name: 'Create a custom @TrackExecutionTime annotation and an aspect that measures method duration.', notes: 'Record the method signature, elapsed time, and outcome without logging sensitive arguments.' },
          { name: 'Implement service-layer logging with @Around advice and safe exception propagation.', notes: 'Explain why proceeding exactly once is normally expected and what happens if proceed() is skipped or called more than once.' },
          { name: 'Implement an audit aspect for selected business operations.', notes: 'Discuss audit completeness, transaction boundaries, sensitive data redaction, and why an aspect is not a substitute for a durable audit design.' },
          { name: 'Compare AOP, servlet filters, Spring MVC interceptors, and explicit decorators.', notes: 'Optional tricky questions: Which layer can inspect raw HTTP requests? Which is suitable for controller-level request timing? Which is suitable for method-level cross-cutting behavior?' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m08',
    name: 'Module 08: Spring Boot fundamentals and auto-configuration',
    duration: '5–7 hours',
    description: 'Understand how Spring Boot starts an application, configures infrastructure, manages dependencies, and supports production-ready configuration.',
    sections: [
      {
        id: 'boot-foundations',
        name: 'Spring Boot architecture and startup',
        tasks: [
          { name: 'Explain why Spring Boot exists and compare Spring Framework with Spring Boot.', notes: 'Optional tricky questions: Does Spring Boot replace Spring? What configuration work does it reduce? Can Spring Boot applications be deployed without an embedded server?' },
          { name: 'Understand @SpringBootApplication and its component-scan, configuration, and auto-configuration roles.', notes: 'Optional tricky questions: What annotations are composed by @SpringBootApplication? What happens if the main application class is placed in the wrong package?' },
          { name: 'Trace SpringApplication.run() through environment preparation, context creation, bean loading, and application startup.', notes: 'Optional tricky questions: When are runners executed? What is the difference between ApplicationRunner and CommandLineRunner?' },
          { name: 'Explain starters, dependency management, and the role of the Spring Boot parent or BOM.', notes: 'Optional tricky questions: Do starters contain all implementation code? Why should dependency versions usually be managed centrally?' },
          { name: 'Understand embedded Tomcat/Jetty/Undertow and executable JAR packaging.', notes: 'Optional tricky questions: What is the difference between an executable JAR and a WAR? How does an embedded servlet container start?' },
        ],
      },
      {
        id: 'auto-configuration',
        name: 'Auto-configuration internals',
        tasks: [
          { name: 'Explain conditional auto-configuration using class, bean, property, and resource conditions.', notes: 'Optional tricky questions: What does @ConditionalOnMissingBean do? Why can a user-defined bean cause an auto-configuration to back off?' },
          { name: 'Understand auto-configuration discovery and ordering at a conceptual level for the chosen Spring Boot version.', notes: 'Optional tricky questions: How do you discover why an auto-configuration matched or did not match? What is the condition evaluation report?' },
          { name: 'Use the condition evaluation report and debug logs to troubleshoot unexpected configuration.', notes: 'Practice explaining evidence instead of saying that Boot configures everything automatically.' },
        ],
      },
      {
        id: 'configuration-ops',
        name: 'Configuration, profiles, and Actuator',
        tasks: [
          { name: 'Use application.properties and application.yml and understand property precedence.', notes: 'Optional tricky questions: How can environment variables override configuration? How would you prevent secrets from appearing in source control or logs?' },
          { name: 'Configure profiles and profile-specific settings for local, test, and production environments.', notes: 'Optional tricky questions: What is the risk of activating multiple profiles? How do you ensure production settings are not accidentally used in tests?' },
          { name: 'Use @ConfigurationProperties with validation for structured application configuration.', notes: 'Optional tricky questions: How do you validate configuration at startup? Why is mutable configuration binding sometimes needed?' },
          { name: 'Enable and secure Spring Boot Actuator endpoints and select useful health and metrics indicators.', notes: 'Optional tricky questions: Should every Actuator endpoint be publicly exposed? What is the difference between liveness and readiness?' },
          { name: 'Configure structured logging, log levels, correlation IDs, and safe exception logging.', notes: 'Optional tricky questions: Why should passwords, tokens, and personal data not be logged? How do correlation IDs help distributed debugging?' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m09',
    name: 'Module 09: REST API development with Spring MVC',
    duration: '6–8 hours',
    description: 'Design maintainable REST APIs with clear DTO boundaries, validation, exception handling, HTTP semantics, pagination, and API documentation.',
    sections: [
      {
        id: 'rest-http',
        name: 'REST and HTTP fundamentals',
        tasks: [
          { name: 'Explain REST constraints and resource-oriented API design.', notes: 'Optional tricky questions: Is REST the same as HTTP? What makes an API RESTful? When is an action-style endpoint acceptable?' },
          { name: 'Choose GET, POST, PUT, PATCH, and DELETE based on semantics and idempotency.', notes: 'Optional tricky questions: Is POST idempotent? Is PUT always a full replacement? Is DELETE idempotent even if the second request returns 404?' },
          { name: 'Use HTTP status codes correctly, including 200, 201, 202, 204, 400, 401, 403, 404, 409, 422, and 500.', notes: 'Optional tricky questions: 401 vs 403? 200 vs 201? 400 vs 422? When should an API return 202 Accepted?' },
          { name: 'Understand headers, content negotiation, JSON serialization, and API versioning approaches.', notes: 'Optional tricky questions: What is the role of Content-Type versus Accept? How can an API evolve without breaking existing clients?' },
        ],
      },
      {
        id: 'spring-mvc',
        name: 'Spring MVC request handling',
        tasks: [
          { name: 'Explain DispatcherServlet and the high-level Spring MVC request lifecycle.', notes: 'Optional tricky questions: What is a HandlerMapping? What does a HandlerAdapter do? Where do argument resolvers and message converters fit?' },
          { name: 'Use @RestController, @RequestMapping, @GetMapping, @PostMapping, and related mapping annotations.', notes: 'Optional tricky questions: What is the difference between @Controller and @RestController? What does @ResponseBody do?' },
          { name: 'Bind input with @PathVariable, @RequestParam, @RequestHeader, and @RequestBody.', notes: 'Optional tricky questions: What happens when a required request parameter is missing? When should data belong in the path versus query string?' },
          { name: 'Separate API DTOs from persistence entities and map between them deliberately.', notes: 'Optional tricky questions: Why should JPA entities not normally be returned directly? What problems can bidirectional entity relationships cause during JSON serialization?' },
          { name: 'Use ResponseEntity and return appropriate status codes and response headers.', notes: 'Optional tricky questions: When is ResponseEntity useful? Should every controller method return ResponseEntity?' },
        ],
      },
      {
        id: 'validation-errors',
        name: 'Validation and exception handling',
        tasks: [
          { name: 'Validate request DTOs using Jakarta Bean Validation annotations and @Valid or @Validated.', notes: 'Optional tricky questions: What is the difference between @Valid and @Validated? How do you validate nested objects and collections?' },
          { name: 'Implement global exception handling with @RestControllerAdvice and @ExceptionHandler.', notes: 'Optional tricky questions: How are exception handlers selected? What is the difference between controller advice and a servlet error page?' },
          { name: 'Design a stable error response containing code, message, timestamp, path, and field errors.', notes: 'Avoid leaking stack traces, SQL details, tokens, or internal class names to clients.' },
          { name: 'Handle validation errors, missing resources, conflicts, malformed JSON, and unexpected failures consistently.', notes: 'Optional tricky questions: How should a duplicate resource be represented? What should happen when an unexpected exception occurs?' },
        ],
      },
      {
        id: 'api-quality',
        name: 'API quality and documentation',
        tasks: [
          { name: 'Implement pagination, sorting, and filtering with Spring Data Pageable where appropriate.', notes: 'Optional tricky questions: Offset pagination vs cursor pagination? What happens when a client requests an extremely large page size?' },
          { name: 'Add OpenAPI documentation and describe request, response, and error contracts.', notes: 'Optional tricky questions: Why is generated API documentation not a substitute for API design?' },
          { name: 'Understand servlet filters, Spring MVC interceptors, and argument resolvers at a high level.', notes: 'Optional tricky questions: Which runs before DispatcherServlet? Which can access handler metadata? How do these differ from AOP?' },
          { name: 'Implement idempotency keys for a state-changing endpoint where duplicate submissions are dangerous.', notes: 'Discuss key scope, persistence, expiry, concurrent duplicate requests, and replaying the original result.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m10',
    name: 'Module 10: SQL, relational database design, and transactions',
    duration: '7–9 hours',
    description: 'Prepare for backend SQL interviews and understand relational modeling, query plans, indexing, transaction isolation, locking, and database performance.',
    sections: [
      {
        id: 'sql-querying',
        name: 'SQL querying and joins',
        tasks: [
          { name: 'Write SELECT queries with filtering, ordering, grouping, HAVING, and aggregate functions.', notes: 'Optional tricky questions: WHERE vs HAVING? COUNT(*) vs COUNT(column)? How are NULL values treated by aggregate functions?' },
          { name: 'Explain INNER, LEFT, RIGHT, and FULL OUTER JOIN and identify join multiplication.', notes: 'Optional tricky questions: Why can a join produce more rows than either input? What is the difference between a condition in ON and WHERE for a LEFT JOIN?' },
          { name: 'Write subqueries, correlated subqueries, CTEs, and EXISTS queries.', notes: 'Optional tricky questions: EXISTS vs IN? When can a correlated subquery be expensive? Is a CTE always materialized?' },
          { name: 'Use window functions such as ROW_NUMBER, RANK, DENSE_RANK, LAG, and SUM OVER.', notes: 'Optional tricky questions: RANK vs DENSE_RANK? How do you find the second-highest salary per department?' },
          { name: 'Solve common SQL interview exercises involving duplicates, top-N records, gaps, and grouped totals.', notes: 'Write the query first, then explain edge cases, NULL behavior, and performance.' },
        ],
      },
      {
        id: 'schema-indexing',
        name: 'Schema design and indexing',
        tasks: [
          { name: 'Explain primary keys, foreign keys, unique constraints, check constraints, and normalization.', notes: 'Optional tricky questions: Why normalize? When might denormalization be justified? Can a foreign key reference a non-primary unique key?' },
          { name: 'Explain B-tree indexes, composite indexes, selectivity, and leftmost-prefix behavior.', notes: 'Optional tricky questions: Why might an index not be used? What is a covering index? Why does column order matter in a composite index?' },
          { name: 'Read EXPLAIN or EXPLAIN ANALYZE output for a representative query.', notes: 'Optional tricky questions: What is a sequential scan? How do estimated rows differ from actual rows? What does a bad cardinality estimate imply?' },
          { name: 'Understand the trade-offs of indexes for read speed, write cost, and storage.', notes: 'Optional tricky questions: Can too many indexes hurt? Why can indexing a low-selectivity column be ineffective?' },
        ],
      },
      {
        id: 'transactions-locking',
        name: 'Transactions, isolation, and locking',
        tasks: [
          { name: 'Explain ACID properties and transaction boundaries.', notes: 'Optional tricky questions: Does ACID guarantee business correctness? What is the difference between atomicity and consistency?' },
          { name: 'Compare READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, and SERIALIZABLE.', notes: 'Optional tricky questions: Dirty read, non-repeatable read, and phantom read? Which anomalies are prevented at each isolation level? Exact behavior can vary by database.' },
          { name: 'Explain optimistic and pessimistic locking and version columns.', notes: 'Optional tricky questions: When is optimistic locking appropriate? What happens when two updates use the same version? How can pessimistic locks cause contention?' },
          { name: 'Understand deadlocks, lock waits, transaction duration, and retry strategy.', notes: 'Optional tricky questions: Why should transactions be short? Can retrying every deadlock be safe? How do consistent lock ordering and indexes help?' },
          { name: 'Design safe money-transfer or inventory-update transactions.', notes: 'Discuss atomicity, consistency constraints, concurrent updates, idempotency, and auditability.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m11',
    name: 'Module 11: JPA, Hibernate, and Spring Data JPA',
    duration: '8–10 hours',
    description: 'Master persistence context behavior, entity states, fetching, relationship mapping, query generation, transactions, and common ORM performance pitfalls.',
    sections: [
      {
        id: 'jpa-foundations',
        name: 'JPA and Hibernate foundations',
        tasks: [
          { name: 'Compare JDBC, JPA, Hibernate, and Spring Data JPA.', notes: 'Optional tricky questions: Is JPA an implementation? Is Hibernate the same as JPA? What does Spring Data JPA add?' },
          { name: 'Explain EntityManager, persistence context, and the entity lifecycle: transient, managed, detached, and removed.', notes: 'Optional tricky questions: What makes an entity managed? What happens after detach? Can a detached entity be updated?' },
          { name: 'Understand persist(), merge(), find(), getReference(), flush(), and remove().', notes: 'Optional tricky questions: Does merge() make the passed object managed? What does getReference() return? Does save() always immediately execute SQL?' },
          { name: 'Explain dirty checking, flush modes, and when SQL is synchronized with the database.', notes: 'Optional tricky questions: Why can an update happen without calling save()? What is the difference between flush and commit?' },
          { name: 'Map entity identifiers, generated values, columns, enums, and embedded value objects.', notes: 'Optional tricky questions: What are the trade-offs of IDENTITY and SEQUENCE generation? Why should enum ordinals be used carefully?' },
        ],
      },
      {
        id: 'relationships-fetching',
        name: 'Relationships and fetching',
        tasks: [
          { name: 'Map OneToOne, OneToMany, ManyToOne, and ManyToMany relationships.', notes: 'Optional tricky questions: Which side owns a bidirectional relationship? What does mappedBy mean? Why is ManyToMany often replaced with an explicit join entity?' },
          { name: 'Explain cascade types and orphanRemoval and use them only when lifecycle ownership is real.', notes: 'Optional tricky questions: Does CascadeType.REMOVE behave like orphanRemoval? What risks come from CascadeType.ALL on shared entities?' },
          { name: 'Compare LAZY and EAGER fetching and understand default fetch strategies.', notes: 'Optional tricky questions: Why is EAGER not a universal fix for LazyInitializationException? Can LAZY be guaranteed for every mapping type and provider?' },
          { name: 'Diagnose LazyInitializationException and choose a deliberate fetch boundary.', notes: 'Optional tricky questions: Why does accessing a lazy collection after the persistence context closes fail? Why is Open Session in View controversial?' },
          { name: 'Solve the N+1 query problem using fetch joins, entity graphs, projections, or batch fetching.', notes: 'Optional tricky questions: Why can a fetch join on multiple collections create a Cartesian explosion? When is a DTO projection better?' },
        ],
      },
      {
        id: 'spring-data',
        name: 'Spring Data repositories and queries',
        tasks: [
          { name: 'Use JpaRepository, CRUD methods, derived query methods, and query naming conventions.', notes: 'Optional tricky questions: How does Spring Data create repository implementations? What are the limits of derived query method names?' },
          { name: 'Write JPQL, native queries, projections, and modifying queries.', notes: 'Optional tricky questions: JPQL vs SQL? Why might a modifying query need clearAutomatically or flushAutomatically? What is a projection?' },
          { name: 'Use pagination and sorting without loading entire tables into memory.', notes: 'Optional tricky questions: Why can a count query be expensive? What is the risk of fetching a collection with pagination?' },
          { name: 'Understand first-level and second-level cache and query cache at a conceptual level.', notes: 'Optional tricky questions: Is the first-level cache enabled by default? Is it shared across EntityManagers? When can second-level cache return stale data?' },
        ],
      },
      {
        id: 'transaction-integration',
        name: 'JPA transaction integration',
        tasks: [
          { name: 'Explain @Transactional propagation, isolation, readOnly, timeout, and rollback rules.', notes: 'Optional tricky questions: Which exceptions trigger rollback by default? What does readOnly actually guarantee? What is the difference between REQUIRED and REQUIRES_NEW?' },
          { name: 'Understand transaction proxy boundaries and self-invocation limitations.', notes: 'Optional tricky questions: Why might a private or internally invoked @Transactional method not start a transaction?' },
          { name: 'Design transaction boundaries in a service method rather than scattering them across controllers.', notes: 'Explain why one business operation should normally have a clear transactional boundary.' },
          { name: 'Handle optimistic locking failures and design a client-safe conflict response.', notes: 'Discuss retries, user-visible conflicts, and why blindly retrying stale business commands can be unsafe.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m12',
    name: 'Module 12: Spring Security, authentication, authorization, and JWT',
    duration: '8–10 hours',
    description: 'Understand the Spring Security filter chain and implement secure authentication and authorization for stateless REST APIs.',
    sections: [
      {
        id: 'security-fundamentals',
        name: 'Security architecture and filter chain',
        tasks: [
          { name: 'Explain authentication vs authorization and principal, credentials, authorities, and roles.', notes: 'Optional tricky questions: Is a role the same as an authority? Can an authenticated user be unauthorized? What does anonymous authentication mean?' },
          { name: 'Explain SecurityFilterChain and the high-level request security flow.', notes: 'Optional tricky questions: Where does the security context come from? What happens when a filter rejects a request? Why does filter order matter?' },
          { name: 'Understand SecurityContextHolder, Authentication, AuthenticationManager, and AuthenticationProvider.', notes: 'Optional tricky questions: Who populates the SecurityContext? What does AuthenticationProvider authenticate? How is the context cleared?' },
          { name: 'Configure authorization rules using request matchers and method-level security.', notes: 'Optional tricky questions: Why should specific matchers precede broad matchers? What is the difference between hasRole and hasAuthority?' },
        ],
      },
      {
        id: 'credentials-users',
        name: 'Users, passwords, and authentication',
        tasks: [
          { name: 'Implement UserDetailsService and understand UserDetails and UserDetailsManager.', notes: 'Optional tricky questions: What is the purpose of UserDetails? How should disabled, locked, expired, and credential-expired accounts behave?' },
          { name: 'Use PasswordEncoder and BCrypt for password hashing.', notes: 'Optional tricky questions: Why hash passwords instead of encrypting them? Why does BCrypt use a salt? Why should password hashes not be reversible?' },
          { name: 'Implement registration and login with safe validation and generic authentication failure messages.', notes: 'Discuss account enumeration, brute-force protection, rate limiting, and audit logging.' },
        ],
      },
      {
        id: 'jwt',
        name: 'JWT and stateless API security',
        tasks: [
          { name: 'Explain JWT structure, claims, signature, expiry, issuer, and audience.', notes: 'Optional tricky questions: Is a JWT encrypted by default? Can a client read its payload? What exactly does signature validation prove?' },
          { name: 'Implement token creation and validation with a maintained JWT library.', notes: 'Discuss algorithm allow-listing, key rotation, issuer/audience validation, clock skew, and secret management.' },
          { name: 'Build a stateless authentication filter and populate the security context safely.', notes: 'Optional tricky questions: Why should a filter not trust claims before signature validation? What should happen for missing, expired, or malformed tokens?' },
          { name: 'Compare access tokens and refresh tokens and design rotation and revocation behavior.', notes: 'Optional tricky questions: Why are access tokens short-lived? What is refresh-token rotation? How do you detect reuse of a revoked refresh token?' },
          { name: 'Understand CORS, CSRF, secure cookies, and browser token-storage trade-offs.', notes: 'Optional tricky questions: Is CORS an authentication mechanism? When is CSRF protection important? Does disabling CSRF make every REST API secure?' },
          { name: 'Apply method-level authorization and protect sensitive operations by role or permission.', notes: 'Discuss least privilege, ownership checks, tenant isolation, and authorization at the service boundary.' },
        ],
      },
      {
        id: 'security-practice',
        name: 'Security implementation and review',
        tasks: [
          { name: 'Implement registration, login, JWT access tokens, refresh flow, logout, and role-based endpoints.', notes: 'Include tests for expired tokens, malformed tokens, missing roles, revoked refresh tokens, and duplicate submissions.' },
          { name: 'Add password reset and account verification flows using short-lived, single-use tokens.', notes: 'Discuss token hashing at rest, expiry, one-time use, and avoiding user enumeration.' },
          { name: 'Review security headers, request limits, dependency updates, and secret handling.', notes: 'Optional tricky questions: What is the principle of least privilege? Why should secrets be rotated? What is the difference between authentication and object-level authorization?' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m13',
    name: 'Module 13: Testing Java and Spring Boot applications',
    duration: '5–7 hours',
    description: 'Write focused unit tests and realistic integration tests, understand test slices and mocks, and test security, persistence, and failure paths.',
    sections: [
      {
        id: 'junit-mockito',
        name: 'JUnit 5 and Mockito',
        tasks: [
          { name: 'Use JUnit 5 tests, lifecycle callbacks, assertions, parameterized tests, and nested tests.', notes: 'Optional tricky questions: What is the difference between @BeforeEach and @BeforeAll? When should parameterized tests be used?' },
          { name: 'Use Mockito mocks, stubs, verify(), argument matchers, and captors.', notes: 'Optional tricky questions: @Mock vs @InjectMocks? When does strict stubbing help? Why should tests avoid verifying every internal call?' },
          { name: 'Test service behavior in isolation and cover success, validation, and failure cases.', notes: 'Explain behavior-focused tests versus implementation-detail tests.' },
          { name: 'Understand spies and why excessive mocking can reduce test value.', notes: 'Optional tricky questions: Mock vs spy? What is a partial mock? Why can mocking repositories hide query problems?' },
        ],
      },
      {
        id: 'spring-testing',
        name: 'Spring Boot test support',
        tasks: [
          { name: 'Compare @SpringBootTest, @WebMvcTest, @DataJpaTest, and plain unit tests.', notes: 'Optional tricky questions: Why is @SpringBootTest slower? What is a test slice? Which beans are loaded by @WebMvcTest?' },
          { name: 'Test MVC endpoints with MockMvc, request validation, serialization, and status codes.', notes: 'Include negative cases and verify the public API contract.' },
          { name: 'Test repositories and mappings against a real database engine where practical.', notes: 'Optional tricky questions: Why can H2 tests pass while PostgreSQL production behavior differs? What is the role of Testcontainers?' },
          { name: 'Test authentication and authorization rules with Spring Security test support.', notes: 'Cover anonymous, authenticated, wrong-role, and resource-ownership cases.' },
        ],
      },
      {
        id: 'test-quality',
        name: 'Test strategy and quality',
        tasks: [
          { name: 'Distinguish unit, integration, contract, end-to-end, and performance tests.', notes: 'Optional tricky questions: What should be tested at each layer? Why are end-to-end tests fewer but more expensive?' },
          { name: 'Use Testcontainers for repeatable integration tests with database or messaging dependencies.', notes: 'Understand startup cost, reuse, cleanup, and CI environment requirements.' },
          { name: 'Test transaction rollback, concurrency conflicts, and idempotency behavior.', notes: 'Explain why concurrency behavior often requires more than a single-threaded unit test.' },
          { name: 'Create a test pyramid and define a practical coverage strategy.', notes: 'Code coverage is a signal, not proof of correctness. Prioritize critical behavior and failure paths.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m14',
    name: 'Module 14: Microservices architecture and distributed systems',
    duration: '7–9 hours',
    description: 'Understand service boundaries, synchronous and asynchronous communication, resilience, distributed data, and the failure modes that distinguish distributed systems from monoliths.',
    sections: [
      {
        id: 'microservice-foundations',
        name: 'Architecture and service boundaries',
        tasks: [
          { name: 'Compare monolith, modular monolith, and microservices and explain the trade-offs.', notes: 'Optional tricky questions: When should you not use microservices? What operational costs do microservices introduce?' },
          { name: 'Identify service boundaries using business capabilities and domain ownership.', notes: 'Optional tricky questions: Why is splitting by technical layer a poor service boundary? What is a bounded context?' },
          { name: 'Explain database-per-service and why services should not share another service database directly.', notes: 'Discuss data ownership, duplicated read models, and cross-service query challenges.' },
          { name: 'Understand synchronous REST communication versus asynchronous messaging.', notes: 'Optional tricky questions: When is synchronous communication simpler? What failure coupling does a long chain of REST calls create?' },
        ],
      },
      {
        id: 'spring-cloud',
        name: 'Spring Cloud patterns and infrastructure',
        tasks: [
          { name: 'Understand API Gateway responsibilities and route requests to downstream services.', notes: 'Optional tricky questions: What belongs in a gateway and what belongs in a service? Can a gateway become a bottleneck or single point of failure?' },
          { name: 'Understand service discovery and client-side load balancing.', notes: 'Optional tricky questions: Why is hard-coded service location fragile? What happens when an instance becomes unhealthy?' },
          { name: 'Centralize configuration and understand configuration refresh and secret boundaries.', notes: 'Discuss startup dependency, config versioning, and secure distribution of credentials.' },
          { name: 'Implement service-to-service authentication and authorization.', notes: 'Optional tricky questions: Is network location a security boundary? How do services establish caller identity?' },
        ],
      },
      {
        id: 'resilience',
        name: 'Resilience and failure handling',
        tasks: [
          { name: 'Explain timeouts, retries, exponential backoff, jitter, and retry budgets.', notes: 'Optional tricky questions: Why can retries amplify an outage? Which errors should not be retried? What is retry storm?' },
          { name: 'Implement circuit breaker states and understand open, half-open, and closed behavior.', notes: 'Optional tricky questions: What problem does a circuit breaker solve? How is it different from retry? What is a fallback and when can it be misleading?' },
          { name: 'Understand bulkheads, rate limiting, and concurrency limits.', notes: 'Discuss isolating slow dependencies and protecting service capacity.' },
          { name: 'Design idempotent consumers and safe handling of duplicate requests or messages.', notes: 'Optional tricky questions: Why is exactly-once processing difficult? How can deduplication be implemented with a database constraint?' },
          { name: 'Understand distributed tracing, correlation IDs, and centralized log aggregation.', notes: 'Explain trace IDs versus span IDs and how they help follow a request across services.' },
        ],
      },
      {
        id: 'distributed-data',
        name: 'Distributed transactions and consistency',
        tasks: [
          { name: 'Explain why a local database transaction cannot atomically cover independent service databases.', notes: 'Optional tricky questions: Why is two-phase commit often avoided in microservices? What trade-offs does eventual consistency introduce?' },
          { name: 'Understand Saga orchestration and choreography with compensating actions.', notes: 'Optional tricky questions: Is a compensation a true rollback? What happens when compensation itself fails?' },
          { name: 'Understand the transactional outbox pattern and reliable event publication.', notes: 'Discuss the dual-write problem, outbox polling or CDC, and idempotent consumers.' },
          { name: 'Design consistency expectations for orders, payments, and inventory.', notes: 'Explain pending states, reservations, compensation, and reconciliation jobs.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m15',
    name: 'Module 15: Kafka and event-driven architecture',
    duration: '6–8 hours',
    description: 'Learn Kafka fundamentals and design reliable event-driven services with partitions, consumer groups, delivery semantics, schema evolution, and failure recovery.',
    sections: [
      {
        id: 'kafka-fundamentals',
        name: 'Kafka architecture and core concepts',
        tasks: [
          { name: 'Explain brokers, topics, partitions, offsets, and replication.', notes: 'Optional tricky questions: Why are partitions important? What determines ordering? What does replication factor mean?' },
          { name: 'Explain producers, consumers, consumer groups, and partition assignment.', notes: 'Optional tricky questions: Can two consumers in the same group read the same partition simultaneously? What happens when consumers outnumber partitions?' },
          { name: 'Understand keys, partitioning, ordering, and log retention.', notes: 'Optional tricky questions: How do you preserve order for events belonging to one order? What happens when a key distribution is skewed?' },
          { name: 'Compare Kafka with a traditional message queue at a conceptual level.', notes: 'Discuss replay, retention, consumer offsets, and workload fit rather than claiming one tool is universally better.' },
        ],
      },
      {
        id: 'delivery-reliability',
        name: 'Delivery semantics and reliability',
        tasks: [
          { name: 'Explain at-most-once, at-least-once, and exactly-once processing semantics.', notes: 'Optional tricky questions: Why can a consumer process a message more than once? What does Kafka exactly-once cover and what does it not automatically cover in an external database?' },
          { name: 'Configure acknowledgement, retries, dead-letter topics, and consumer error handling.', notes: 'Discuss poison messages, retry ordering, bounded retries, and operational replay.' },
          { name: 'Implement idempotent consumers and safe offset handling.', notes: 'Optional tricky questions: What if the database commit succeeds but offset commit fails? How do you prevent duplicate side effects?' },
          { name: 'Understand producer idempotence and transactions at a high level.', notes: 'Avoid conflating producer idempotence with end-to-end exactly-once business processing.' },
        ],
      },
      {
        id: 'spring-kafka',
        name: 'Spring for Apache Kafka',
        tasks: [
          { name: 'Configure Kafka producers and consumers in Spring Boot.', notes: 'Understand serializers, deserializers, bootstrap servers, consumer groups, and environment configuration.' },
          { name: 'Use KafkaTemplate, @KafkaListener, and listener container configuration.', notes: 'Optional tricky questions: What controls listener concurrency? How are partitions assigned to listener threads?' },
          { name: 'Handle retries, dead-letter publishing, and message conversion.', notes: 'Explain the operational workflow for inspecting and replaying failed events.' },
          { name: 'Design event schemas and safe schema evolution.', notes: 'Discuss backward and forward compatibility, optional fields, schema registry concepts, and versioning.' },
        ],
      },
      {
        id: 'event-project',
        name: 'Event-driven implementation exercise',
        tasks: [
          { name: 'Publish OrderCreated and PaymentCompleted events from separate services.', notes: 'Document event ownership, event IDs, timestamps, aggregate IDs, and schema versions.' },
          { name: 'Consume events to update order state and inventory with idempotency protection.', notes: 'Test duplicate delivery, out-of-order events, consumer restart, and database failure.' },
          { name: 'Add a dead-letter path, structured logs, metrics, and a replay procedure.', notes: 'A production design needs visibility and recovery, not only a successful happy-path demo.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m16',
    name: 'Module 16: Docker, deployment, observability, and production readiness',
    duration: '5–7 hours',
    description: 'Package and operate Spring Boot services, understand container configuration, health checks, metrics, tracing, and deployment safety.',
    sections: [
      {
        id: 'docker',
        name: 'Docker and container fundamentals',
        tasks: [
          { name: 'Explain images, containers, layers, registries, volumes, and networks.', notes: 'Optional tricky questions: Image vs container? Why are containers not lightweight virtual machines? What is the role of a container layer?' },
          { name: 'Write a multi-stage Dockerfile for a Spring Boot application.', notes: 'Discuss build-time versus runtime dependencies, image size, non-root execution, and reproducibility.' },
          { name: 'Run an application with PostgreSQL and Kafka using Docker Compose.', notes: 'Explain service DNS, health checks, volumes, environment variables, and startup dependencies.' },
          { name: 'Understand container memory/CPU limits and JVM behavior in containers.', notes: 'Optional tricky questions: Why can a JVM behave differently under a container memory limit? What is the risk of hard-coded heap settings?' },
        ],
      },
      {
        id: 'observability',
        name: 'Health, metrics, logs, and traces',
        tasks: [
          { name: 'Configure Actuator health, readiness, and liveness endpoints.', notes: 'Optional tricky questions: Why should readiness differ from liveness? Should every dependency failure make a process restart?' },
          { name: 'Expose and interpret application metrics using Micrometer and a metrics backend.', notes: 'Understand counters, gauges, timers, percentiles, and cardinality risks.' },
          { name: 'Add distributed tracing and propagate trace context across HTTP and messaging.', notes: 'Explain why logs alone are insufficient for understanding distributed latency.' },
          { name: 'Design useful dashboards and alerts for latency, traffic, errors, and saturation.', notes: 'Use actionable thresholds and avoid alert fatigue.' },
        ],
      },
      {
        id: 'delivery',
        name: 'Build and deployment workflow',
        tasks: [
          { name: 'Create a CI pipeline that compiles, tests, packages, and scans the application.', notes: 'Discuss reproducible builds, dependency vulnerability checks, and failing fast.' },
          { name: 'Manage configuration and secrets outside the container image.', notes: 'Never bake production credentials into source code, Docker layers, or public logs.' },
          { name: 'Understand rolling, blue-green, and canary deployment strategies.', notes: 'Optional tricky questions: How do you reduce downtime? How do database migrations affect rollback?' },
          { name: 'Plan graceful shutdown, connection draining, and backward-compatible database migrations.', notes: 'Discuss expand-and-contract migrations and old/new application compatibility.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m17',
    name: 'Module 17: System design for Java backend interviews',
    duration: '7–9 hours',
    description: 'Practice structured backend system design from requirements through APIs, data models, scaling, reliability, security, and trade-offs.',
    sections: [
      {
        id: 'design-method',
        name: 'System design method and fundamentals',
        tasks: [
          { name: 'Clarify functional requirements, non-functional requirements, assumptions, and constraints.', notes: 'Interview technique: ask about scale, latency, consistency, availability, data retention, and security before drawing boxes.' },
          { name: 'Estimate traffic, storage, bandwidth, and capacity using rough calculations.', notes: 'Optional tricky questions: How many requests per second? What is peak-to-average ratio? How would you estimate storage growth?' },
          { name: 'Design APIs, data models, indexes, and ownership boundaries.', notes: 'Explain why API and schema design should follow requirements rather than technology preferences.' },
          { name: 'Discuss caching, load balancing, replication, partitioning, and rate limiting.', notes: 'Optional tricky questions: Cache-aside vs write-through? Cache invalidation? Hot keys? Read replicas and stale reads?' },
          { name: 'Evaluate consistency, availability, fault tolerance, and graceful degradation.', notes: 'Avoid reciting CAP as a slogan; explain the actual failure scenario and consistency choice.' },
        ],
      },
      {
        id: 'design-exercises',
        name: 'System design practice cases',
        tasks: [
          { name: 'Design a URL shortener with key generation, redirect lookup, analytics, and abuse controls.', notes: 'Discuss collision handling, hot links, cache strategy, expiry, and read/write ratio.' },
          { name: 'Design an order and payment workflow for an e-commerce system.', notes: 'Discuss inventory reservation, payment idempotency, Saga compensation, outbox, and reconciliation.' },
          { name: 'Design a notification service supporting email, SMS, and push.', notes: 'Discuss queues, preferences, retries, provider rate limits, deduplication, and delivery status.' },
          { name: 'Design a rate limiter for APIs.', notes: 'Compare fixed window, sliding window, token bucket, and distributed coordination.' },
          { name: 'Design a banking transfer service with auditability and concurrency safety.', notes: 'Discuss double-entry ledger concepts, atomic updates, idempotency, authorization, and reconciliation.' },
          { name: 'Design a file/document processing service with asynchronous jobs.', notes: 'Discuss upload limits, object storage, job state, retries, poison jobs, and eventual completion.' },
        ],
      },
      {
        id: 'design-communication',
        name: 'Communicating trade-offs',
        tasks: [
          { name: 'Explain one design decision with at least two alternatives and the reason for choosing one.', notes: 'Interview technique: state assumptions, identify the bottleneck, describe trade-offs, and say what would change at a larger scale.' },
          { name: 'Identify single points of failure and propose realistic mitigations.', notes: 'Optional tricky questions: Is a managed database automatically highly available? What happens if the message broker is unavailable?' },
          { name: 'Discuss security, observability, cost, and operational ownership in every design.', notes: 'Do not treat security and operations as last-minute add-ons.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m18',
    name: 'Module 18: DSA and coding interview practice',
    duration: 'Ongoing; 30–45 minutes daily',
    description: 'Maintain coding fluency throughout the roadmap. Prioritize common data structures, patterns, complexity analysis, and Java implementation quality.',
    sections: [
      {
        id: 'foundations',
        name: 'Core data structures and patterns',
        tasks: [
          { name: 'Solve array and string problems: frequency, prefix sums, two pointers, and sliding window.', notes: 'Target: 15–20 carefully selected problems. Explain edge cases and complexity aloud.' },
          { name: 'Solve HashMap and HashSet problems involving duplicates, grouping, and lookup.', notes: 'Target: 10–15 problems. Choose data structures based on required ordering and complexity.' },
          { name: 'Solve stack, queue, monotonic stack, and deque problems.', notes: 'Target: 8–10 problems. Include valid parentheses, next greater element, and sliding-window maximum.' },
          { name: 'Solve binary search problems on sorted data and answer-space search.', notes: 'Target: 8–10 problems. Be precise about loop invariants and boundary conditions.' },
          { name: 'Solve linked-list problems including reversal, cycle detection, and merging.', notes: 'Target: 6–8 problems. Draw pointer changes before coding.' },
        ],
      },
      {
        id: 'advanced-patterns',
        name: 'Trees, recursion, graphs, and dynamic programming',
        tasks: [
          { name: 'Solve binary tree traversal, depth, diameter, path, and BST problems.', notes: 'Target: 10–12 problems. Explain recursive state and iterative alternatives.' },
          { name: 'Practice recursion and backtracking for subsets, permutations, and combinations.', notes: 'Target: 5–7 problems. Identify decision space and pruning conditions.' },
          { name: 'Learn graph traversal with BFS, DFS, cycle detection, and topological sorting.', notes: 'Target: 5–8 problems depending on target role.' },
          { name: 'Practice introductory dynamic programming with memoization and tabulation.', notes: 'Target: 5–8 problems. Define state, transition, base cases, and iteration order.' },
        ],
      },
      {
        id: 'coding-interview-habits',
        name: 'Interview execution and Java coding habits',
        tasks: [
          { name: 'State brute-force and optimized approaches before writing code.', notes: 'Interview technique: discuss constraints, complexity, and why the optimization is valid.' },
          { name: 'Write readable Java using appropriate collections, helper methods, and meaningful names.', notes: 'Avoid overengineering and avoid using raw types. Handle null and empty inputs intentionally.' },
          { name: 'Test edge cases manually and explain time and space complexity.', notes: 'Use empty input, one element, duplicates, negative values, overflow boundaries, and large input where relevant.' },
          { name: 'Complete timed mock coding sessions and review mistakes.', notes: 'Track recurring issues: missed constraints, off-by-one errors, incorrect data structure choice, and unclear explanation.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m19',
    name: 'Module 19: Optional advanced track — Spring AI and LLM application development',
    duration: '8–12 hours; optional after core interview preparation',
    description: 'Explore Spring AI as an additional specialization for Java backend roles involving LLM integration, retrieval-augmented generation, tool calling, and production AI application concerns.',
    notes: 'OPTIONAL TRACK. Do not let this replace Core Java, Spring Boot, Security, JPA, SQL, testing, or microservices preparation. Spring AI APIs and provider integrations evolve; use the current official Spring AI reference for exact version-specific configuration.',
    sections: [
      {
        id: 'spring-ai-foundations',
        name: 'Spring AI architecture and model integration',
        tasks: [
          { name: 'Explain where Spring AI fits in a Spring Boot application and what abstractions it provides.', notes: 'Optional tricky questions: Why use a framework abstraction instead of calling an LLM provider SDK directly? What trade-offs come with abstraction?' },
          { name: 'Configure a supported chat model provider using externalized credentials and configuration.', notes: 'Discuss provider portability, secrets management, timeouts, rate limits, and model selection.' },
          { name: 'Use ChatClient to send prompts and handle model responses.', notes: 'Optional tricky questions: What is a prompt template? How would you handle token limits, empty responses, and provider failures?' },
          { name: 'Design system, user, and assistant message flows and manage conversation history.', notes: 'Discuss context windows, token budgets, privacy, and how conversation state is persisted.' },
          { name: 'Request structured output and validate model-generated data before using it.', notes: 'Optional tricky questions: Is structured output guaranteed to be correct? Why must model output still be validated?' },
        ],
      },
      {
        id: 'spring-ai-tools',
        name: 'Advisors, tools, and function calling',
        tasks: [
          { name: 'Understand Spring AI advisors and how they can intercept or augment model interactions.', notes: 'Use the current Spring AI documentation for advisor names and APIs because these can change between releases.' },
          { name: 'Expose a narrowly scoped Java method as a model-callable tool.', notes: 'Optional tricky questions: Should an LLM be allowed to call arbitrary application methods? How do you validate arguments and enforce authorization?' },
          { name: 'Implement tool execution with input validation, authorization, timeouts, and bounded output.', notes: 'Require explicit approval for consequential actions such as payments, deletion, or external messages.' },
          { name: 'Handle tool errors and prevent repeated or unbounded tool-call loops.', notes: 'Discuss idempotency, maximum steps, audit logs, and user confirmation.' },
        ],
      },
      {
        id: 'rag-vector',
        name: 'Embeddings, vector stores, and RAG',
        tasks: [
          { name: 'Explain embeddings and semantic similarity and compare vector search with keyword search.', notes: 'Optional tricky questions: Does vector similarity prove factual relevance? What is the difference between an embedding model and a chat model?' },
          { name: 'Ingest documents, split text into chunks, and preserve metadata and source references.', notes: 'Discuss chunk size, overlap, document structure, access control, and re-indexing.' },
          { name: 'Store and retrieve embeddings using a supported vector store integration.', notes: 'Understand similarity metrics, top-k retrieval, metadata filtering, and tenant isolation.' },
          { name: 'Build a RAG flow that retrieves context and asks the model to answer from that context.', notes: 'Optional tricky questions: Does RAG eliminate hallucinations? What should the application do when retrieval returns no relevant context?' },
          { name: 'Evaluate retrieval and answer quality with representative questions and expected source evidence.', notes: 'Track retrieval relevance, groundedness, citation correctness, latency, and cost.' },
        ],
      },
      {
        id: 'spring-ai-production',
        name: 'Production considerations and capstone',
        tasks: [
          { name: 'Add conversation persistence, model usage tracking, rate limits, and provider error handling.', notes: 'Discuss data retention, privacy, cost ceilings, and tenant-level quotas.' },
          { name: 'Protect against prompt injection in retrieved documents and untrusted tool output.', notes: 'Treat retrieved text as data, enforce tool permissions outside the model, and never rely on prompt instructions as the only security boundary.' },
          { name: 'Build a document Q&A REST API using Spring Boot, Spring AI, a vector store, and a supported model provider.', notes: 'Capstone: upload document, ingest chunks, ask question, retrieve sources, return grounded answer, and test unsupported questions.' },
        ],
      },
    ],
  },
  {
    id: 'java-v2-m20',
    name: 'Module 20: Interview revision, project explanation, and mock interviews',
    duration: '6–8 hours plus repeated revision',
    description: 'Convert preparation into interview performance: concise explanations, project deep dives, debugging stories, behavioral examples, and timed mock interviews.',
    sections: [
      {
        id: 'revision',
        name: 'Technical revision and question bank',
        tasks: [
          { name: 'Create concise revision notes for Core Java, Collections, Streams, Concurrency, and JVM.', notes: 'For every topic, prepare a 60-second explanation, a deeper explanation, a code example, and one tricky follow-up.' },
          { name: 'Create concise revision notes for Spring Core, AOP, Boot, REST, Security, and JPA.', notes: 'Prioritize internals and failure scenarios over annotation definitions.' },
          { name: 'Revise SQL, transactions, microservices, Kafka, testing, Docker, and system design.', notes: 'Explain trade-offs and production failure modes rather than memorizing one-line definitions.' },
          { name: 'Revisit every question marked weak or incorrect and answer it without notes.', notes: 'Use spaced repetition: revisit difficult topics after one day, one week, and before interviews.' },
        ],
      },
      {
        id: 'project-deep-dive',
        name: 'Project and experience deep dive',
        tasks: [
          { name: 'Prepare a clear architecture explanation for your current or most relevant backend project.', notes: 'Cover business purpose, architecture, request flow, database, security, integrations, deployment, and your own contribution.' },
          { name: 'Prepare two technical challenges and explain diagnosis, options, decision, and outcome.', notes: 'Use genuine examples. Do not invent metrics, ownership, or production incidents.' },
          { name: 'Explain one API end-to-end from HTTP request through controller, service, repository, transaction, and database.', notes: 'Be ready for follow-ups on validation, exceptions, query behavior, concurrency, and tests.' },
          { name: 'Explain one performance or reliability improvement you made or would make.', notes: 'If you have not implemented it, clearly distinguish actual experience from a proposed improvement.' },
        ],
      },
      {
        id: 'mock-interviews',
        name: 'Mock interview rounds',
        tasks: [
          { name: 'Complete a 45-minute Core Java and coding mock interview.', notes: 'Include OOP, collections internals, streams, exceptions, concurrency, and one coding exercise.' },
          { name: 'Complete a 45-minute Spring Boot, REST, JPA, and Security mock interview.', notes: 'Include bean lifecycle, AOP/proxies, auto-configuration, transactions, N+1, and JWT.' },
          { name: 'Complete a 45-minute microservices, Kafka, SQL, and system design mock interview.', notes: 'Explain failure scenarios, consistency, retries, idempotency, and trade-offs.' },
          { name: 'Complete a behavioral interview using STAR examples.', notes: 'Prepare examples for ownership, disagreement, prioritization, learning from mistakes, collaboration, and handling ambiguity.' },
          { name: 'Review recordings or notes and create a focused improvement list.', notes: 'Track clarity, correctness, depth, communication, and whether answers directly addressed the question.' },
        ],
      },
    ],
  },
];

export const JAVA_SPRING_BOOT_V2_ROADMAP: Roadmap = {
  id: 'java-spring-boot-v2',
  name: 'Java + Spring Boot V2',
  description: 'A detailed, interview-focused Java backend roadmap covering Core Java, collections, modern Java, concurrency, JVM, Spring Framework, Spring AOP, Spring Boot, REST, SQL, JPA/Hibernate, Security, testing, microservices, Kafka, Docker, system design, DSA, and an optional Spring AI specialization. Each task includes optional tricky interviewer/HR follow-up questions in its Notes.',
  emoji: '☕',
  type: 'predefined',
  duration: '20 modules',
  color: 'orange',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  topics: curriculum.map(createModuleTopic),
};
