// "Java" course data, loaded by course.html?c=java. Java can't run in the browser, so code is read-only here:
// every example is a complete program (save as Main.java, run with: java Main.java) unless noted.
(window.PYML_DATA = window.PYML_DATA || {}).java = {
    runtime: "none",
    offline: "Java runs on your machine: save the code as Main.java and run java Main.java (JDK 17+; lessons marked Java 21 need JDK 21), or paste it into IntelliJ IDEA / VS Code.",
    hero: {
        h: "Java from fundamentals to senior-level concurrency and JVM internals",
        p: "Core language, collections, generics, streams, modern Java (records, sealed types, pattern matching, virtual threads), concurrency, the JVM, GC, profiling and design — with interview questions for 7+ years of experience after every module."
    },
    band: {h: "Run the examples on your machine", p: "Every example is a complete program: save it as Main.java and run <code>java Main.java</code> with JDK 17 or newer (JDK 21 for the lessons that say so). Use Show solution on each exercise after you try it."},
    M: [
        {
            id: "jf", t: "Java Fundamentals", d: "Types, control flow, OOP, equality and exceptions — the base every interview checks.", L: [
                {
                    id: "jbasics", t: "Syntax, types & control flow", m: 25, b: `<ul><li><b>Primitives</b> (<code>int</code>, <code>long</code>, <code>double</code>, <code>boolean</code>, <code>char</code>…) hold values; <b>wrappers</b> (<code>Integer</code>…) are objects, needed in collections. Autoboxing converts between them — and can throw <code>NullPointerException</code> when unboxing <code>null</code>.</li><li><code>==</code> compares references for objects: <code>Integer</code> values -128..127 are cached, so <code>==</code> "works" for small numbers and fails for large ones. Use <code>equals</code>.</li><li><code>int</code> overflows silently (<code>Integer.MAX_VALUE + 1</code> is negative) — use <code>long</code> or <code>Math.addExact</code>.</li><li><code>var</code> (Java 10+) infers local variable types.</li><li><b>Switch expressions</b> (Java 14+): <code>case A, B -&gt; value;</code> no fall-through, must be exhaustive.</li><li><code>String</code> is immutable; build strings in loops with <code>StringBuilder</code>.</li></ul>`,
                    c: `public class Main {
    enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }

    public static void main(String[] args) {
        Integer a = 127, b = 127, c = 1000, d = 1000;
        System.out.println("127 == 127: " + (a == b));        // true  (cached)
        System.out.println("1000 == 1000: " + (c == d));      // false (different objects)
        System.out.println("equals: " + c.equals(d));          // true

        int big = Integer.MAX_VALUE;
        System.out.println("overflow: " + (big + 1));
        System.out.println("as long: " + ((long) big + 1));

        var day = Day.SAT;
        String kind = switch (day) {
            case SAT, SUN -> "weekend";
            default -> "weekday";
        };
        System.out.println(day + " is a " + kind);

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) sb.append(i).append(i < 5 ? "," : "");
        System.out.println(sb);
    }
}`,
                    k: "Write <code>static String grade(int score)</code> using a <b>switch expression</b> on <code>score / 10</code>: 9 or 10 → \"A\", 8 → \"B\", 7 → \"C\", otherwise \"F\". Throw <code>IllegalArgumentException</code> for scores outside 0–100. Test it from <code>main</code>.",
                    s: `public class Main {
    static String grade(int score) {
        if (score < 0 || score > 100) throw new IllegalArgumentException("score must be 0-100: " + score);
        return switch (score / 10) {
            case 10, 9 -> "A";
            case 8 -> "B";
            case 7 -> "C";
            default -> "F";
        };
    }

    public static void main(String[] args) {
        System.out.println(grade(95) + grade(100) + grade(85) + grade(70) + grade(42)); // AABCF
        try {
            grade(101);
        } catch (IllegalArgumentException e) {
            System.out.println("rejected: " + e.getMessage());
        }
    }
}`
                },
                {
                    id: "joop", t: "OOP: classes, interfaces & inheritance", m: 30, b: `<ul><li><b>Encapsulation</b>: private fields, behaviour-rich methods, validate in constructors.</li><li><b>Interfaces</b> define capabilities; they can have <code>default</code> and <code>static</code> methods (Java 8+) and <code>private</code> helpers (9+). A class can implement many.</li><li><b>Abstract classes</b> share state and partial implementation; single inheritance only.</li><li><b>Polymorphism</b>: code against the interface; the runtime type's method runs (dynamic dispatch).</li><li><b>Composition over inheritance</b>: inheritance couples you to the parent's implementation (fragile base class). Prefer holding a collaborator and delegating.</li><li><b>Overloading</b> (same name, different parameters, chosen at compile time) vs <b>overriding</b> (subclass replaces behaviour, chosen at runtime; use <code>@Override</code>).</li></ul>`,
                    c: `import java.util.List;

public class Main {
    interface Notifier {
        void send(String to, String message);
        default void sendAll(List<String> recipients, String message) {
            recipients.forEach(r -> send(r, message));
        }
    }

    static class EmailNotifier implements Notifier {
        public void send(String to, String message) { System.out.println("EMAIL to " + to + ": " + message); }
    }

    static class SmsNotifier implements Notifier {
        public void send(String to, String message) { System.out.println("SMS to " + to + ": " + message); }
    }

    // Composition: OrderService HAS a Notifier instead of extending one
    static class OrderService {
        private final Notifier notifier;
        OrderService(Notifier notifier) { this.notifier = notifier; }
        void placeOrder(String customer) {
            // ... save the order ...
            notifier.send(customer, "Your order is confirmed");
        }
    }

    public static void main(String[] args) {
        new OrderService(new EmailNotifier()).placeOrder("asha@mail.com");
        new OrderService(new SmsNotifier()).placeOrder("+91-98765");
        Notifier n = new SmsNotifier();
        n.sendAll(List.of("a", "b"), "Sale today");
    }
}`,
                    k: "Create an interface <code>Shape</code> with <code>double area()</code> and a <code>default String describe()</code> returning the class's simple name and its area. Implement <code>Circle(radius)</code> and <code>Rectangle(width, height)</code>, then compute the total area of a <code>List&lt;Shape&gt;</code>.",
                    s: `import java.util.List;

public class Main {
    interface Shape {
        double area();
        default String describe() {
            return getClass().getSimpleName() + " with area " + String.format("%.2f", area());
        }
    }

    record Circle(double radius) implements Shape {
        public double area() { return Math.PI * radius * radius; }
    }

    record Rectangle(double width, double height) implements Shape {
        public double area() { return width * height; }
    }

    public static void main(String[] args) {
        List<Shape> shapes = List.of(new Circle(1), new Rectangle(2, 3));
        shapes.forEach(s -> System.out.println(s.describe()));
        double total = shapes.stream().mapToDouble(Shape::area).sum();
        System.out.printf("total area = %.2f%n", total);
    }
}`
                },
                {
                    id: "jeq", t: "equals, hashCode & immutability", m: 25, b: `<p><b>The contract</b>: if <code>a.equals(b)</code> then <code>a.hashCode() == b.hashCode()</code>. Override both or neither. <code>equals</code> must be reflexive, symmetric, transitive, consistent, and <code>x.equals(null)</code> is false.</p><ul><li>Break the contract and <code>HashMap</code>/<code>HashSet</code> silently misbehave: "equal" objects land in different buckets, so lookups fail and duplicates appear.</li><li>Never use mutable fields in <code>hashCode</code> for objects stored in hash collections.</li><li><b>Records</b> (Java 16+) generate <code>equals</code>, <code>hashCode</code> and <code>toString</code> from their components.</li><li><b>Immutable classes</b>: <code>final</code> class, <code>private final</code> fields, no setters, defensive copies of mutable inputs (<code>List.copyOf</code>), return new objects from "modifiers". They're thread-safe and safe as map keys.</li></ul>`,
                    c: `import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Main {
    static class BadPoint {                     // equals without hashCode: broken in HashSet
        final int x, y;
        BadPoint(int x, int y) { this.x = x; this.y = y; }
        @Override public boolean equals(Object o) {
            return o instanceof BadPoint p && p.x == x && p.y == y;
        }
    }

    static final class Point {                  // correct, immutable
        private final int x, y;
        Point(int x, int y) { this.x = x; this.y = y; }
        @Override public boolean equals(Object o) {
            if (this == o) return true;
            return o instanceof Point p && p.x == x && p.y == y;
        }
        @Override public int hashCode() { return Objects.hash(x, y); }
    }

    record RPoint(int x, int y) {}             // the record does all of that for you

    public static void main(String[] args) {
        Set<BadPoint> bad = new HashSet<>(Set.of(new BadPoint(1, 2)));
        System.out.println("BadPoint found: " + bad.contains(new BadPoint(1, 2)));   // usually false
        Set<Point> good = new HashSet<>(Set.of(new Point(1, 2)));
        System.out.println("Point found: " + good.contains(new Point(1, 2)));         // true
        System.out.println("record: " + new RPoint(1, 2) + " equal=" + new RPoint(1, 2).equals(new RPoint(1, 2)));
    }
}`,
                    k: "Write an immutable class <code>Money</code> with <code>long amountPaise</code> and <code>String currency</code>: validate in the constructor (non-null currency, non-negative amount), implement <code>equals</code>, <code>hashCode</code> and <code>toString</code>, and a <code>plus(Money other)</code> that returns a new <code>Money</code> and throws <code>IllegalArgumentException</code> when currencies differ.",
                    s: `import java.util.Objects;

public class Main {
    static final class Money {
        private final long amountPaise;
        private final String currency;

        Money(long amountPaise, String currency) {
            if (amountPaise < 0) throw new IllegalArgumentException("negative amount");
            this.currency = Objects.requireNonNull(currency, "currency");
            this.amountPaise = amountPaise;
        }

        Money plus(Money other) {
            if (!currency.equals(other.currency)) throw new IllegalArgumentException("currency mismatch");
            return new Money(Math.addExact(amountPaise, other.amountPaise), currency);
        }

        @Override public boolean equals(Object o) {
            if (this == o) return true;
            return o instanceof Money m && m.amountPaise == amountPaise && m.currency.equals(currency);
        }
        @Override public int hashCode() { return Objects.hash(amountPaise, currency); }
        @Override public String toString() { return currency + " " + amountPaise / 100 + "." + String.format("%02d", amountPaise % 100); }
    }

    public static void main(String[] args) {
        Money a = new Money(15050, "INR"), b = new Money(2500, "INR");
        System.out.println(a.plus(b) + " " + a.plus(b).equals(new Money(17550, "INR")));
        try { a.plus(new Money(100, "USD")); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}`
                },
                {
                    id: "jexc", t: "Exceptions", m: 25, b: `<ul><li><b>Checked</b> exceptions (<code>IOException</code>, extends <code>Exception</code>) must be caught or declared — for recoverable conditions the caller should handle. <b>Unchecked</b> (<code>RuntimeException</code>) signal programming errors or are used for most business errors in modern frameworks (Spring rolls back transactions on unchecked by default). <code>Error</code> (OutOfMemoryError) — don't catch.</li><li><b>try-with-resources</b> closes <code>AutoCloseable</code> resources automatically, in reverse order, and keeps the original exception (close failures become <i>suppressed</i>).</li><li><b>Chain causes</b>: <code>throw new OrderException("...", e)</code> — never lose the stack trace.</li><li>Don't swallow exceptions (<code>catch (Exception e) {}</code>), don't use exceptions for normal control flow, catch the most specific type, log once at the boundary.</li><li><code>finally</code> always runs (except <code>System.exit</code>/JVM crash); a <code>return</code> in <code>finally</code> hides exceptions — avoid it.</li></ul>`,
                    c: `import java.io.BufferedReader;
import java.io.IOException;
import java.io.StringReader;

public class Main {
    static class Resource implements AutoCloseable {
        private final String name;
        Resource(String name) { this.name = name; System.out.println("open " + name); }
        @Override public void close() { System.out.println("close " + name); }
    }

    static int firstNumber(String text) throws IOException {
        try (BufferedReader reader = new BufferedReader(new StringReader(text))) {
            return Integer.parseInt(reader.readLine().trim());
        }
    }

    public static void main(String[] args) throws IOException {
        try (Resource a = new Resource("db"); Resource b = new Resource("file")) {
            System.out.println("working...");
            throw new IllegalStateException("boom");
        } catch (IllegalStateException e) {
            System.out.println("caught " + e.getMessage() + " after both resources closed (reverse order)");
        }
        System.out.println(firstNumber(" 42 \\nignored"));
        try {
            firstNumber("abc");
        } catch (NumberFormatException e) {
            System.out.println("unchecked: " + e.getMessage());
        }
    }
}`,
                    k: "Create a <b>checked</b> exception <code>InvalidAgeException</code>. Write <code>static int parseAge(String s) throws InvalidAgeException</code> that parses the text, throws <code>InvalidAgeException</code> (with the original <code>NumberFormatException</code> as the <b>cause</b>) for non-numbers, and for ages outside 0–150.",
                    s: `public class Main {
    static class InvalidAgeException extends Exception {
        InvalidAgeException(String message) { super(message); }
        InvalidAgeException(String message, Throwable cause) { super(message, cause); }
    }

    static int parseAge(String s) throws InvalidAgeException {
        final int age;
        try {
            age = Integer.parseInt(s.trim());
        } catch (NumberFormatException e) {
            throw new InvalidAgeException("not a number: " + s, e);
        }
        if (age < 0 || age > 150) throw new InvalidAgeException("out of range: " + age);
        return age;
    }

    public static void main(String[] args) {
        for (String input : new String[]{"34", "abc", "200"}) {
            try {
                System.out.println("age = " + parseAge(input));
            } catch (InvalidAgeException e) {
                System.out.println(e.getMessage() + (e.getCause() != null ? " (cause: " + e.getCause().getClass().getSimpleName() + ")" : ""));
            }
        }
    }
}`
                }
            ],
            iq: [
                ["B", `JDK vs JRE vs JVM?`, `<p>The JVM executes bytecode. The JRE is the JVM plus the standard libraries needed to run programs. The JDK adds development tools (javac, jshell, jcmd, jlink…). Since Java 11 you normally just install a JDK.</p>`],
                ["B", `Why is String immutable in Java?`, `<p>Safety and performance: strings can be shared from the string pool, cached hash codes make them fast map keys, they're inherently thread-safe, and security-sensitive values (class names, file paths, URLs) can't be changed after validation.</p>`],
                ["B", `Difference between an abstract class and an interface?`, `<p>An abstract class can have state (fields), constructors and any method visibility; a class extends only one. An interface defines a contract with abstract, default, static and private methods but no instance state; a class implements many. Use interfaces for capabilities, abstract classes to share implementation in a closely related hierarchy.</p>`],
                ["B", `What is the difference between == and equals()?`, `<p><code>==</code> compares primitive values or object references (same instance). <code>equals()</code> compares logical equality as defined by the class (String, Integer and records compare contents).</p>`],
                ["S", `Explain the equals/hashCode contract and what breaks if you violate it.`, `<p>Equal objects must have equal hash codes; equals must be reflexive, symmetric, transitive and consistent. If you override equals but not hashCode, two equal objects usually land in different HashMap buckets, so <code>contains</code>/<code>get</code> fail and sets hold duplicates. If hashCode depends on mutable fields and the object changes while stored, it becomes unreachable in the map — a memory leak and a lookup bug.</p>`],
                ["S", `Checked vs unchecked exceptions — what's your design philosophy?`, `<p>Checked exceptions force handling of recoverable, expected conditions but leak implementation details through signatures and don't compose with lambdas/streams. Most modern codebases (and Spring) favour unchecked exceptions with a well-defined domain hierarchy, translated at boundaries, plus a global handler that maps them to responses. Use checked exceptions sparingly for truly recoverable cases in library APIs.</p>`],
                ["S", `How do you design an immutable class, and why bother?`, `<p>Make the class final (or use a record), all fields private final, no setters, validate in the constructor, defensively copy mutable inputs and outputs (<code>List.copyOf</code>), and return new instances from modifier methods. Immutable objects are thread-safe without locks, safe as map keys and cache entries, easier to reason about, and can be shared freely.</p>`],
                ["S", `What happens with try/finally when both the try block and close() throw?`, `<p>With try-with-resources, the exception from the try block is the primary one and the close() exception is attached as a suppressed exception (<code>getSuppressed()</code>), so nothing is lost. With a manual try/finally, an exception thrown in finally replaces the original, which is lost — one reason to prefer try-with-resources.</p>`],
                ["S", `Composition vs inheritance — give a real example where inheritance went wrong.`, `<p>Classic case: extending <code>HashSet</code> to count added elements by overriding both <code>add</code> and <code>addAll</code> double counts because <code>addAll</code> calls <code>add</code> internally — the subclass depends on parent implementation details (fragile base class). Composition (wrap a Set and delegate) avoids it. Use inheritance only for true "is-a" relationships designed for extension.</p>`]
            ]
        },
        {
            id: "jc", t: "Core Java APIs", d: "Collections, generics, lambdas & streams and modern Java features.", L: [
                {
                    id: "jcoll", t: "Collections framework", m: 30, b: `<ul><li><b>List</b>: <code>ArrayList</code> (array-backed, O(1) get, amortized O(1) add — the default) vs <code>LinkedList</code> (rarely the right choice; poor cache locality).</li><li><b>Set</b>: <code>HashSet</code> (O(1)), <code>LinkedHashSet</code> (insertion order), <code>TreeSet</code> (sorted, O(log n)).</li><li><b>Map</b>: <code>HashMap</code>, <code>LinkedHashMap</code> (insertion or access order — an easy LRU cache), <code>TreeMap</code> (sorted, range queries), <code>EnumMap</code>.</li><li><b>Queue/Deque</b>: <code>ArrayDeque</code> for stacks and queues, <code>PriorityQueue</code> for heaps.</li><li><b>HashMap internals</b>: an array of buckets; index from the key's hash (high bits spread in); collisions form a linked list that becomes a red-black tree at 8 entries (when the table is large enough); resizes (doubles) when size exceeds capacity × load factor 0.75.</li><li><code>List.of</code>/<code>Map.of</code> are immutable (and reject nulls); iterators are <b>fail-fast</b> — modifying a collection while iterating throws <code>ConcurrentModificationException</code> (use <code>removeIf</code> or the iterator's <code>remove</code>).</li></ul>`,
                    c: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> counts = new HashMap<>();
        for (String w : "the cat and the hat and the bat".split(" ")) {
            counts.merge(w, 1, Integer::sum);
        }
        System.out.println(counts);

        Map<String, Integer> sorted = new TreeMap<>(counts);
        System.out.println(sorted + " first=" + ((TreeMap<String, Integer>) sorted).firstKey());

        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1); stack.push(2); stack.push(3);
        System.out.println("pop: " + stack.pop());

        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
        pq.add(new int[]{1, 50}); pq.add(new int[]{2, 10}); pq.add(new int[]{3, 30});
        System.out.println("cheapest task id: " + pq.poll()[0]);

        List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
        nums.removeIf(n -> n % 2 == 0);          // safe removal while "iterating"
        System.out.println(nums);
    }
}`,
                    k: "Implement a generic <code>LruCache&lt;K, V&gt;</code> with a fixed capacity by extending <code>LinkedHashMap</code> in <b>access order</b> and overriding <code>removeEldestEntry</code>. Show that reading a key protects it from eviction.",
                    s: `import java.util.LinkedHashMap;
import java.util.Map;

public class Main {
    static class LruCache<K, V> extends LinkedHashMap<K, V> {
        private final int capacity;
        LruCache(int capacity) {
            super(16, 0.75f, true);              // true = access order
            this.capacity = capacity;
        }
        @Override protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
            return size() > capacity;
        }
    }

    public static void main(String[] args) {
        LruCache<String, Integer> cache = new LruCache<>(2);
        cache.put("a", 1);
        cache.put("b", 2);
        cache.get("a");                          // a is now most recently used
        cache.put("c", 3);                       // evicts b
        System.out.println(cache.keySet());      // [a, c]
    }
}`
                },
                {
                    id: "jgen", t: "Generics", m: 25, b: `<ul><li>Generics give compile-time type safety: <code>List&lt;String&gt;</code> can't accidentally hold an Integer.</li><li><b>Type erasure</b>: type arguments are removed at compile time, so at runtime <code>List&lt;String&gt;</code> and <code>List&lt;Integer&gt;</code> are the same class. Consequences: no <code>new T()</code>, no <code>new T[]</code>, no <code>instanceof List&lt;String&gt;</code>, and overloads can clash after erasure.</li><li><b>Bounded types</b>: <code>&lt;T extends Comparable&lt;T&gt;&gt;</code>.</li><li><b>Wildcards — PECS</b>: Producer <code>extends</code>, Consumer <code>super</code>. Read from a <code>List&lt;? extends Number&gt;</code>; write into a <code>List&lt;? super Integer&gt;</code>.</li><li>Generics are <b>invariant</b>: <code>List&lt;Integer&gt;</code> is not a <code>List&lt;Number&gt;</code> (arrays are covariant — and that causes <code>ArrayStoreException</code>).</li></ul>`,
                    c: `import java.util.ArrayList;
import java.util.List;

public class Main {
    static double sum(List<? extends Number> numbers) {          // producer: extends
        double total = 0;
        for (Number n : numbers) total += n.doubleValue();
        return total;
    }

    static void addOneToFive(List<? super Integer> sink) {       // consumer: super
        for (int i = 1; i <= 5; i++) sink.add(i);
    }

    static <T> T firstOrDefault(List<T> list, T fallback) {
        return list.isEmpty() ? fallback : list.get(0);
    }

    public static void main(String[] args) {
        System.out.println(sum(List.of(1, 2, 3)) + " " + sum(List.of(1.5, 2.5)));
        List<Number> sink = new ArrayList<>();
        addOneToFive(sink);
        System.out.println(sink);
        System.out.println(firstOrDefault(List.<String>of(), "none"));

        Object[] arr = new String[1];
        try { arr[0] = 42; } catch (ArrayStoreException e) { System.out.println("arrays are covariant: " + e); }
    }
}`,
                    k: "Write a generic method <code>static &lt;T extends Comparable&lt;? super T&gt;&gt; T max(List&lt;? extends T&gt; list)</code> that returns the largest element and throws <code>IllegalArgumentException</code> for an empty list. Call it with a list of Strings and a list of Integers.",
                    s: `import java.util.List;

public class Main {
    static <T extends Comparable<? super T>> T max(List<? extends T> list) {
        if (list.isEmpty()) throw new IllegalArgumentException("empty list");
        T best = list.get(0);
        for (T item : list) {
            if (item.compareTo(best) > 0) best = item;
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(max(List.of("pear", "apple", "zucchini", "kiwi")));
        System.out.println(max(List.of(3, 17, 5)));
    }
}`
                },
                {
                    id: "jstream", t: "Lambdas & Streams", m: 30, b: `<ul><li><b>Functional interfaces</b> have one abstract method: <code>Function</code>, <code>Predicate</code>, <code>Supplier</code>, <code>Consumer</code>, <code>BiFunction</code>, <code>UnaryOperator</code>. Lambdas and method references (<code>String::length</code>) implement them. Captured local variables must be effectively final.</li><li><b>Streams</b>: source → intermediate operations (lazy: <code>filter</code>, <code>map</code>, <code>flatMap</code>, <code>sorted</code>, <code>distinct</code>) → terminal operation (<code>collect</code>, <code>reduce</code>, <code>forEach</code>, <code>count</code>). Nothing runs until the terminal operation; a stream can be consumed once.</li><li><b>Collectors</b>: <code>groupingBy</code>, <code>counting</code>, <code>averagingDouble</code>, <code>joining</code>, <code>toMap</code> (give a merge function for duplicate keys!), <code>partitioningBy</code>.</li><li><code>Optional</code> for return values that may be absent — not for fields or parameters.</li><li><b>Parallel streams</b> use the common ForkJoinPool: only for CPU-heavy work on large data, never with blocking I/O or shared mutable state.</li></ul>`,
                    c: `import java.util.*;
import java.util.stream.*;

public class Main {
    record Employee(String name, String dept, double salary) {}

    public static void main(String[] args) {
        List<Employee> staff = List.of(
            new Employee("Asha", "Eng", 140000), new Employee("Ravi", "Eng", 95000),
            new Employee("Dev", "Data", 120000), new Employee("Nisha", "Data", 125000),
            new Employee("Anu", "Sales", 70000));

        List<String> highEarners = staff.stream()
            .filter(e -> e.salary() > 100000)
            .map(Employee::name)
            .sorted()
            .toList();
        System.out.println(highEarners);

        Map<String, Long> headcount = staff.stream()
            .collect(Collectors.groupingBy(Employee::dept, TreeMap::new, Collectors.counting()));
        System.out.println(headcount);

        String names = staff.stream().map(Employee::name).collect(Collectors.joining(", ", "[", "]"));
        System.out.println(names);

        Optional<Employee> top = staff.stream().max(Comparator.comparingDouble(Employee::salary));
        System.out.println(top.map(Employee::name).orElse("nobody"));

        int total = IntStream.rangeClosed(1, 100).filter(i -> i % 3 == 0).sum();
        System.out.println(total);
    }
}`,
                    k: "Using the same <code>Employee</code> record, build (1) a <code>TreeMap&lt;String, Double&gt;</code> of average salary per department, and (2) a <code>Map&lt;String, String&gt;</code> of the top earner's name per department — each with a single stream pipeline.",
                    s: `import java.util.*;
import java.util.stream.*;

public class Main {
    record Employee(String name, String dept, double salary) {}

    public static void main(String[] args) {
        List<Employee> staff = List.of(
            new Employee("Asha", "Eng", 140000), new Employee("Ravi", "Eng", 95000),
            new Employee("Dev", "Data", 120000), new Employee("Nisha", "Data", 125000),
            new Employee("Anu", "Sales", 70000));

        TreeMap<String, Double> avg = staff.stream().collect(Collectors.groupingBy(
            Employee::dept, TreeMap::new, Collectors.averagingDouble(Employee::salary)));
        System.out.println(avg);

        Map<String, String> topEarner = staff.stream().collect(Collectors.groupingBy(
            Employee::dept,
            Collectors.collectingAndThen(
                Collectors.maxBy(Comparator.comparingDouble(Employee::salary)),
                e -> e.map(Employee::name).orElseThrow())));
        System.out.println(new TreeMap<>(topEarner));
    }
}`
                },
                {
                    id: "jmodern", t: "Modern Java (17–21)", m: 30, b: `<p>Java now ships a release every six months, with an LTS every two years (17, 21, 25). Features interviewers expect you to know:</p><ul><li><b>Records</b> (16): immutable data carriers; compact constructors for validation.</li><li><b>Sealed types</b> (17): <code>sealed interface Shape permits Circle, Square</code> — a closed hierarchy the compiler knows about.</li><li><b>Pattern matching</b>: <code>if (o instanceof String s)</code> (16); <b>switch patterns</b> and <b>record patterns</b> (21): <code>case Circle(double r) -&gt; ...</code> — with sealed types, the switch is checked for exhaustiveness, no default needed.</li><li><b>Text blocks</b> (15): multi-line strings with <code>"""</code>.</li><li><b>Virtual threads</b> (21): cheap threads for blocking I/O at massive concurrency (next module).</li><li><b>Sequenced collections</b> (21): <code>getFirst()</code>, <code>getLast()</code>, <code>reversed()</code> on lists, deques and linked sets/maps.</li></ul><div class="tip">This example needs JDK 21.</div>`,
                    c: `import java.util.List;

public class Main {
    sealed interface Shape permits Circle, Square, Rect {}
    record Circle(double r) implements Shape {}
    record Square(double side) implements Shape {}
    record Rect(double w, double h) implements Shape {
        Rect {                                         // compact constructor: validation
            if (w <= 0 || h <= 0) throw new IllegalArgumentException("sizes must be positive");
        }
    }

    static double area(Shape s) {
        return switch (s) {                            // exhaustive: no default needed
            case Circle(double r) -> Math.PI * r * r;
            case Square(double side) -> side * side;
            case Rect(double w, double h) when w == h -> w * w;
            case Rect(double w, double h) -> w * h;
        };
    }

    public static void main(String[] args) {
        List<Shape> shapes = List.of(new Circle(1), new Square(2), new Rect(2, 3));
        shapes.forEach(s -> System.out.printf("%s -> %.2f%n", s, area(s)));

        Object o = "hello";
        if (o instanceof String str && str.length() > 3) System.out.println(str.toUpperCase());

        String json = """
            {"name": "Asha", "skills": ["java", "sql"]}
            """;
        System.out.print(json);
        System.out.println(shapes.getFirst() + " ... " + shapes.getLast());
    }
}`,
                    k: "Model arithmetic expressions as a <b>sealed</b> interface <code>Expr</code> with records <code>Num(int value)</code>, <code>Add(Expr left, Expr right)</code> and <code>Mul(Expr left, Expr right)</code>. Write <code>static int eval(Expr e)</code> using a switch with <b>record patterns</b> (JDK 21), and evaluate (2 + 3) × 4.",
                    s: `public class Main {
    sealed interface Expr permits Num, Add, Mul {}
    record Num(int value) implements Expr {}
    record Add(Expr left, Expr right) implements Expr {}
    record Mul(Expr left, Expr right) implements Expr {}

    static int eval(Expr e) {
        return switch (e) {
            case Num(int v) -> v;
            case Add(Expr l, Expr r) -> eval(l) + eval(r);
            case Mul(Expr l, Expr r) -> eval(l) * eval(r);
        };
    }

    public static void main(String[] args) {
        Expr expr = new Mul(new Add(new Num(2), new Num(3)), new Num(4));
        System.out.println(expr + " = " + eval(expr));   // 20
    }
}`
                }
            ],
            iq: [
                ["B", `ArrayList vs LinkedList?`, `<p>ArrayList: contiguous array, O(1) random access, amortized O(1) append, O(n) insert/remove in the middle, cache-friendly. LinkedList: O(1) insert/remove at known nodes but O(n) access and poor locality; in practice ArrayList (or ArrayDeque for queues) is almost always faster.</p>`],
                ["B", `HashMap vs TreeMap vs LinkedHashMap?`, `<p>HashMap: unordered, O(1) average. LinkedHashMap: keeps insertion (or access) order, O(1). TreeMap: sorted by key with navigation methods (floorKey, subMap), O(log n).</p>`],
                ["B", `What is a functional interface?`, `<p>An interface with exactly one abstract method (it may have default/static methods), which lambdas and method references can implement — e.g. <code>Runnable</code>, <code>Comparator</code>, <code>Function</code>. Annotate with <code>@FunctionalInterface</code> to have the compiler enforce it.</p>`],
                ["S", `Explain how HashMap works internally, including Java 8 changes.`, `<p>A table of buckets (power-of-two size). <code>hash()</code> XORs the high bits into the low bits; index = hash &amp; (n − 1). Each bucket holds a linked list of nodes; since Java 8 a bucket with ≥ 8 nodes is converted to a red-black tree (if the table has ≥ 64 buckets), making worst-case lookups O(log n) instead of O(n) under heavy collisions. When size exceeds capacity × 0.75 the table doubles and entries are redistributed (each moves to index i or i + oldCap). Not thread-safe; concurrent resize in old versions could even corrupt it.</p>`],
                ["S", `What is type erasure and what limitations does it cause?`, `<p>The compiler checks generic types and then erases them to their bounds (usually Object), inserting casts. Consequences: no generic type info at runtime (no <code>new T()</code>, <code>T[]</code> creation, <code>instanceof List&lt;String&gt;</code>), overloading methods that differ only by type argument isn't allowed, primitives can't be type arguments, and heap pollution is possible with raw types and varargs. Frameworks work around it with type tokens (<code>TypeReference</code>) or reflection on declared generic signatures.</p>`],
                ["S", `What are the pitfalls of Collectors.toMap and parallel streams?`, `<p><code>toMap</code> throws <code>IllegalStateException</code> on duplicate keys unless you pass a merge function, and <code>NullPointerException</code> on null values. Parallel streams run on the shared common ForkJoinPool, so blocking I/O starves the whole application; they only help for large, CPU-bound, easily splittable work with no shared mutable state, and ordering operations (sorted, findFirst, forEachOrdered) reduce the benefit. Measure before using them.</p>`],
                ["S", `Why are records useful, and what are their restrictions?`, `<p>Records are transparent, shallowly immutable data carriers: constructor, accessors, equals/hashCode/toString generated — ideal for DTOs, value objects, map keys and pattern matching. Restrictions: fields are final, can't extend another class (implicitly extend Record), can't declare instance fields beyond components, and immutability is shallow (a List component must be copied defensively). JPA entities generally can't be records (they need mutable, proxyable classes).</p>`],
                ["S", `How do sealed types and pattern matching change domain modeling in Java?`, `<p>Sealed interfaces plus records give algebraic data types: a closed set of variants that the compiler knows. Switch with record patterns over a sealed type is checked for exhaustiveness, so adding a new variant produces compile errors everywhere it must be handled — safer than visitor patterns or instanceof chains. Good for results (Success/Failure), commands, events and ASTs.</p>`]
            ]
        },
        {
            id: "jcc", t: "Concurrency", d: "Threads, executors, the memory model, java.util.concurrent, CompletableFuture and virtual threads.", L: [
                {
                    id: "jthreads", t: "Threads & ExecutorService", m: 30, b: `<ul><li>Create threads via <code>Runnable</code> (no result) or <code>Callable</code> (returns a value, can throw). Don't manage raw threads in application code — use an <b>ExecutorService</b>.</li><li><code>submit()</code> returns a <code>Future</code>; <code>future.get()</code> blocks (always use a timeout in servers); <code>invokeAll</code> runs a batch.</li><li><b>Pool sizing</b>: CPU-bound ≈ number of cores; I/O-bound = cores × (1 + wait time / compute time) — or use virtual threads.</li><li>Always <b>shut down</b> executors (<code>shutdown()</code> then <code>awaitTermination</code>), or use try-with-resources on <code>ExecutorService</code> (Java 19+).</li><li>Prefer <code>ThreadPoolExecutor</code> with a <b>bounded</b> queue and a rejection policy in production — <code>Executors.newFixedThreadPool</code> uses an unbounded queue that can grow until OutOfMemoryError.</li><li>Name your threads (a <code>ThreadFactory</code>) so thread dumps are readable.</li></ul>`,
                    c: `import java.util.List;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(3);
        try {
            Future<String> f = pool.submit(() -> {
                Thread.sleep(200);
                return "report ready on " + Thread.currentThread().getName();
            });
            System.out.println("submitted, doing other work...");
            System.out.println(f.get(2, TimeUnit.SECONDS));

            List<Callable<Integer>> jobs = List.of(() -> 1, () -> 2, () -> 3);
            int sum = 0;
            for (Future<Integer> r : pool.invokeAll(jobs)) sum += r.get();
            System.out.println("sum = " + sum);
        } finally {
            pool.shutdown();
            if (!pool.awaitTermination(5, TimeUnit.SECONDS)) pool.shutdownNow();
        }

        ThreadPoolExecutor bounded = new ThreadPoolExecutor(
            2, 4, 30, TimeUnit.SECONDS,
            new ArrayBlockingQueue<>(100),                 // bounded queue
            new ThreadPoolExecutor.CallerRunsPolicy());    // back-pressure when full
        bounded.execute(() -> System.out.println("bounded pool works"));
        bounded.shutdown();
    }
}`,
                    k: "Compute the sum of squares of 1..1,000,000 (as a <code>long</code>) by splitting the range into 4 <code>Callable&lt;Long&gt;</code> tasks run on a fixed pool of 4 threads with <code>invokeAll</code>. Check the result against a single-threaded loop.",
                    s: `import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        final int n = 1_000_000, parts = 4;
        ExecutorService pool = Executors.newFixedThreadPool(parts);
        try {
            List<Callable<Long>> tasks = new ArrayList<>();
            int chunk = n / parts;
            for (int p = 0; p < parts; p++) {
                final int from = p * chunk + 1, to = (p == parts - 1) ? n : (p + 1) * chunk;
                tasks.add(() -> {
                    long s = 0;
                    for (long i = from; i <= to; i++) s += i * i;
                    return s;
                });
            }
            long total = 0;
            for (Future<Long> f : pool.invokeAll(tasks)) total += f.get();

            long check = 0;
            for (long i = 1; i <= n; i++) check += i * i;
            System.out.println(total + " " + (total == check));
        } finally {
            pool.shutdown();
        }
    }
}`
                },
                {
                    id: "jsync", t: "synchronized, volatile & the Java Memory Model", m: 30, b: `<ul><li><b>Race condition</b>: <code>count++</code> is read-modify-write — three steps — so concurrent increments get lost.</li><li>The <b>Java Memory Model</b> defines <b>happens-before</b>: unlocking a monitor happens-before the next lock of it; a write to a <code>volatile</code> happens-before subsequent reads; <code>Thread.start</code>/<code>join</code> create edges too. Without such an edge, another thread may never see your write (CPU caches, compiler reordering).</li><li><code>volatile</code> gives <b>visibility and ordering</b>, not atomicity — fine for a stop flag, wrong for a counter.</li><li><code>synchronized</code> gives mutual exclusion + visibility. <code>ReentrantLock</code> adds tryLock with timeout, fairness and multiple conditions; <code>ReadWriteLock</code>/<code>StampedLock</code> for read-heavy data.</li><li><b>Atomics</b> (<code>AtomicInteger</code>, <code>LongAdder</code> for high contention) use lock-free CAS.</li><li><b>Deadlock</b>: two threads each hold a lock the other needs. Prevent with a global lock ordering, timeouts (<code>tryLock</code>), and keeping critical sections small.</li></ul>`,
                    c: `import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    static int unsafeCount = 0;
    static volatile boolean running = true;

    public static void main(String[] args) throws InterruptedException {
        Runnable unsafe = () -> { for (int i = 0; i < 100_000; i++) unsafeCount++; };
        Thread a = new Thread(unsafe), b = new Thread(unsafe);
        a.start(); b.start(); a.join(); b.join();
        System.out.println("unsafe count (expected 200000): " + unsafeCount);

        AtomicInteger safe = new AtomicInteger();
        Runnable atomic = () -> { for (int i = 0; i < 100_000; i++) safe.incrementAndGet(); };
        Thread c = new Thread(atomic), d = new Thread(atomic);
        c.start(); d.start(); c.join(); d.join();
        System.out.println("atomic count: " + safe.get());

        Thread worker = new Thread(() -> {
            long spins = 0;
            while (running) spins++;          // volatile: guaranteed to see the update
            System.out.println("worker stopped");
        });
        worker.start();
        Thread.sleep(100);
        running = false;
        worker.join();
    }
}`,
                    k: "A <code>BankAccount</code> with <code>deposit</code> and <code>withdraw</code> is used by many threads. Make it thread-safe so the balance can never go negative, using a <code>ReentrantLock</code>, and add <code>transfer(from, to, amount)</code> that can't deadlock when two threads transfer in opposite directions at the same time.",
                    s: `import java.util.concurrent.locks.ReentrantLock;

public class Main {
    static class BankAccount {
        private static int nextId = 0;
        final int id;
        private final ReentrantLock lock = new ReentrantLock();
        private long balance;

        BankAccount(long balance) { this.balance = balance; synchronized (BankAccount.class) { id = nextId++; } }

        void deposit(long amount) { lock.lock(); try { balance += amount; } finally { lock.unlock(); } }

        boolean withdraw(long amount) {
            lock.lock();
            try {
                if (amount > balance) return false;
                balance -= amount;
                return true;
            } finally { lock.unlock(); }
        }

        long balance() { lock.lock(); try { return balance; } finally { lock.unlock(); } }

        // Always lock the account with the smaller id first -> no circular wait, no deadlock
        static boolean transfer(BankAccount from, BankAccount to, long amount) {
            BankAccount first = from.id < to.id ? from : to, second = first == from ? to : from;
            first.lock.lock();
            try {
                second.lock.lock();
                try {
                    if (!from.withdraw(amount)) return false;   // ReentrantLock: re-locking is fine
                    to.deposit(amount);
                    return true;
                } finally { second.lock.unlock(); }
            } finally { first.lock.unlock(); }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        BankAccount a = new BankAccount(1000), b = new BankAccount(1000);
        Thread t1 = new Thread(() -> { for (int i = 0; i < 10_000; i++) BankAccount.transfer(a, b, 1); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < 10_000; i++) BankAccount.transfer(b, a, 1); });
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println(a.balance() + b.balance());   // always 2000
    }
}`
                },
                {
                    id: "jcf", t: "java.util.concurrent & CompletableFuture", m: 30, b: `<ul><li><code>ConcurrentHashMap</code>: thread-safe without locking the whole map; use atomic <code>compute</code>, <code>merge</code>, <code>computeIfAbsent</code> — not get-then-put.</li><li>Coordination: <code>CountDownLatch</code> (wait for N events), <code>Semaphore</code> (limit concurrency), <code>CyclicBarrier</code>/<code>Phaser</code>, <code>BlockingQueue</code> for producer–consumer.</li><li><b>CompletableFuture</b> composes async work: <code>supplyAsync</code> → <code>thenApply</code> (map) / <code>thenCompose</code> (flatMap) / <code>thenCombine</code> (zip) / <code>allOf</code>, with <code>exceptionally</code>/<code>handle</code> for errors and <code>orTimeout</code>/<code>completeOnTimeout</code>.</li><li>Pass your own executor for blocking I/O — the default common pool is sized for CPU work.</li><li>Copy-on-write lists for read-mostly listener lists; never <code>Collections.synchronizedMap</code> for hot paths.</li></ul>`,
                    c: `import java.util.concurrent.*;

public class Main {
    static String slow(String what, long ms) {
        try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        return what;
    }

    public static void main(String[] args) throws Exception {
        ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();
        ExecutorService io = Executors.newFixedThreadPool(8);
        CountDownLatch done = new CountDownLatch(100);
        for (int i = 0; i < 100; i++) {
            io.submit(() -> { hits.merge("home", 1, Integer::sum); done.countDown(); });
        }
        done.await();
        System.out.println("hits: " + hits);

        long t = System.currentTimeMillis();
        CompletableFuture<String> user = CompletableFuture.supplyAsync(() -> slow("Asha", 300), io);
        CompletableFuture<String> orders = CompletableFuture.supplyAsync(() -> slow("3 orders", 300), io);
        String page = user.thenCombine(orders, (u, o) -> u + " has " + o).get();
        System.out.println(page + " in ~" + (System.currentTimeMillis() - t) + " ms (parallel)");

        String safe = CompletableFuture.supplyAsync(() -> { if (true) throw new IllegalStateException("down"); return "x"; }, io)
            .exceptionally(ex -> "fallback (" + ex.getCause().getMessage() + ")")
            .get();
        System.out.println(safe);
        io.shutdown();
    }
}`,
                    k: "Fetch a product's <code>price</code> (takes 200 ms) and <code>stock</code> (takes 300 ms) <b>concurrently</b> with CompletableFuture on your own executor, combine them into one string, and make the whole thing fall back to <code>\"unavailable\"</code> if it takes longer than 1 second or either call fails.",
                    s: `import java.util.concurrent.*;

public class Main {
    static <T> T after(long ms, T value) {
        try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        return value;
    }

    public static void main(String[] args) throws Exception {
        ExecutorService io = Executors.newFixedThreadPool(4);
        try {
            long t = System.currentTimeMillis();
            CompletableFuture<Double> price = CompletableFuture.supplyAsync(() -> after(200, 499.0), io);
            CompletableFuture<Integer> stock = CompletableFuture.supplyAsync(() -> after(300, 12), io);
            String result = price.thenCombine(stock, (p, s) -> "price " + p + ", stock " + s)
                .completeOnTimeout("unavailable", 1, TimeUnit.SECONDS)
                .exceptionally(ex -> "unavailable")
                .get();
            System.out.println(result + " (" + (System.currentTimeMillis() - t) + " ms)");
        } finally {
            io.shutdown();
        }
    }
}`
                },
                {
                    id: "jvthreads", t: "Virtual threads (Java 21)", m: 25, b: `<p><b>Virtual threads</b> are lightweight threads managed by the JVM. When one blocks on I/O, the JVM unmounts it from its carrier (platform) thread, which runs another virtual thread. You can have millions.</p><ul><li>They make the simple <b>thread-per-request, blocking style</b> scale like async code — no reactive callbacks.</li><li>Use <code>Executors.newVirtualThreadPerTaskExecutor()</code> or <code>Thread.ofVirtual().start(...)</code>. Spring Boot 3.2+: <code>spring.threads.virtual.enabled=true</code>.</li><li><b>Don't pool</b> virtual threads — create one per task. Limit access to scarce resources (DB connections) with a <code>Semaphore</code> or the connection pool, not the thread count.</li><li>They help <b>I/O-bound</b> work, not CPU-bound work.</li><li><b>Pinning</b>: in Java 21–23 a virtual thread blocking inside <code>synchronized</code> pins its carrier thread (fixed in Java 24); prefer <code>ReentrantLock</code> around blocking calls on those versions. Watch heavy <code>ThreadLocal</code> use — consider <code>ScopedValue</code>.</li><li><b>Structured concurrency</b> (preview) treats a group of subtasks as one unit with clean cancellation and error handling.</li></ul><div class="tip">This example needs JDK 21.</div>`,
                    c: `import java.time.Duration;
import java.util.concurrent.Executors;
import java.util.stream.IntStream;

public class Main {
    public static void main(String[] args) {
        long start = System.currentTimeMillis();
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            IntStream.range(0, 10_000).forEach(i -> executor.submit(() -> {
                Thread.sleep(Duration.ofSeconds(1));       // a blocking "I/O call"
                return i;
            }));
        }                                                  // close() waits for all tasks
        System.out.println("10,000 blocking tasks finished in " + (System.currentTimeMillis() - start) + " ms");

        Thread vt = Thread.ofVirtual().name("worker-1").start(() ->
            System.out.println("running in " + Thread.currentThread()));
        try { vt.join(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
    }
}`,
                    k: "Simulate calling a slow downstream API (200 ms) for 1,000 user ids, but the API allows only <b>50 concurrent calls</b>. Use virtual threads for the requests and a <code>Semaphore</code> to enforce the limit, and print the total time (should be about 1000 / 50 × 200 ms ≈ 4 s).",
                    s: `import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;

public class Main {
    static final Semaphore LIMIT = new Semaphore(50);

    static String callApi(int userId) throws InterruptedException {
        LIMIT.acquire();
        try {
            Thread.sleep(200);
            return "user-" + userId;
        } finally {
            LIMIT.release();
        }
    }

    public static void main(String[] args) {
        long start = System.currentTimeMillis();
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 1000; i++) {
                final int id = i;
                executor.submit(() -> callApi(id));
            }
        }
        System.out.println("done in " + (System.currentTimeMillis() - start) + " ms");
    }
}`
                }
            ],
            iq: [
                ["B", `Runnable vs Callable?`, `<p>Runnable's <code>run()</code> returns nothing and can't throw checked exceptions; Callable's <code>call()</code> returns a value and can throw. Submitting either to an ExecutorService gives a Future.</p>`],
                ["B", `What does the volatile keyword do?`, `<p>It guarantees that writes to the variable are visible to other threads and prevents reordering around it (happens-before). It does not make compound actions like <code>count++</code> atomic.</p>`],
                ["B", `What is a deadlock?`, `<p>Two or more threads each wait forever for a lock held by another. Conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. Break circular wait with a consistent lock order or use tryLock with timeouts.</p>`],
                ["S", `Explain the Java Memory Model and happens-before with an example.`, `<p>The JMM specifies when a write by one thread is guaranteed visible to another. Without a happens-before relationship, compilers and CPUs may reorder or cache, so another thread can see stale or partially constructed values. Edges include: program order within a thread, monitor unlock → later lock, volatile write → later read, Thread.start, Thread.join, and final-field semantics after construction. Example: double-checked locking is only correct if the instance field is volatile.</p>`],
                ["S", `synchronized vs ReentrantLock vs atomics — when to use each?`, `<p>synchronized: simplest, block-scoped, automatic release — the default for short critical sections. ReentrantLock: tryLock with timeout, interruptible locking, fairness, multiple Conditions, and (on Java 21–23) avoids virtual-thread pinning. Atomics/LongAdder: lock-free counters and single-variable state with CAS; LongAdder scales better under heavy contention. For whole data structures use concurrent collections.</p>`],
                ["S", `How does ConcurrentHashMap achieve thread safety in Java 8+?`, `<p>No global lock: reads are lock-free (volatile node reads); inserts into an empty bucket use CAS; updates to a non-empty bucket synchronize on that bucket's head node only; resizing is done cooperatively by multiple threads transferring bins. Size uses striped counters. Compound operations must use atomic methods (compute, merge, putIfAbsent); null keys/values aren't allowed to avoid ambiguity.</p>`],
                ["S", `How would you size thread pools for a service that calls slow downstream APIs?`, `<p>For I/O-bound work: threads ≈ cores × (1 + wait/compute) — but that can be hundreds, which costs memory and context switching. Better options: virtual threads (Java 21) with a semaphore per downstream to respect its limits, or async non-blocking clients. Always use bounded queues, timeouts on every call, bulkheads (separate pools per dependency) and circuit breakers so one slow dependency doesn't exhaust all threads.</p>`],
                ["S", `What are virtual threads good and bad at, and what is pinning?`, `<p>Good: huge numbers of concurrent blocking I/O tasks with simple sequential code. Bad: CPU-bound work (no speedup), code relying on thread pools to limit resource use, and heavy ThreadLocal caching. Pinning: in Java 21–23 a virtual thread that blocks inside a synchronized block (or native call) stays mounted on its carrier thread, reducing scalability; diagnose with <code>-Djdk.tracePinnedThreads</code>/JFR and replace with ReentrantLock. Java 24 removed most synchronized pinning.</p>`],
                ["S", `CompletableFuture: thenApply vs thenCompose vs thenCombine, and a common production bug.`, `<p>thenApply maps the result synchronously; thenCompose chains another async step that returns a CompletableFuture (flatMap, avoiding nested futures); thenCombine joins two independent futures. Common bug: running blocking calls in <code>supplyAsync</code> without an executor, which uses the common ForkJoinPool and starves everything else. Also: forgetting timeouts and exception handling, so failures are silently swallowed until <code>join()</code>.</p>`]
            ]
        },
        {
            id: "jvm", t: "JVM Internals & Performance", d: "Memory areas, class loading, JIT, garbage collection and production troubleshooting.", L: [
                {
                    id: "jmem", t: "Memory, class loading & the JIT", m: 30, b: `<ul><li><b>Stack</b> (per thread): frames with local variables and references; too deep recursion → <code>StackOverflowError</code>.</li><li><b>Heap</b> (shared): all objects. Young generation (Eden + survivor spaces) and old generation. Too much live data → <code>OutOfMemoryError: Java heap space</code>.</li><li><b>Metaspace</b> (native memory): class metadata. Leaking class loaders (redeploys, dynamic proxies) → <code>OutOfMemoryError: Metaspace</code>. Also: code cache, thread stacks, direct buffers.</li><li><b>Class loading</b>: bootstrap → platform → application loaders, parent-first delegation; classes load lazily on first use and are initialized once (static initializers).</li><li><b>JIT</b>: code starts interpreted, hot methods are compiled by C1 then optimized by C2 (inlining, escape analysis — objects that don't escape can avoid heap allocation). That's why the JVM "warms up" and why microbenchmarks need JMH.</li><li>Memory leaks in Java = objects still reachable: unbounded caches/static maps, listeners never removed, ThreadLocals in pools, unclosed resources.</li></ul>`,
                    c: `import java.util.ArrayList;
import java.util.List;

public class Main {
    static int depth = 0;
    static void recurse() { depth++; recurse(); }

    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        System.out.printf("max heap %d MB, total %d MB, free %d MB, cores %d%n",
            rt.maxMemory() >> 20, rt.totalMemory() >> 20, rt.freeMemory() >> 20, rt.availableProcessors());

        try { recurse(); } catch (StackOverflowError e) { System.out.println("stack overflow at depth " + depth); }

        List<byte[]> keep = new ArrayList<>();
        try {
            while (true) keep.add(new byte[10 * 1024 * 1024]);       // 10 MB each, all reachable
        } catch (OutOfMemoryError e) {
            int mb = keep.size() * 10;
            keep.clear();                                            // release so we can continue
            System.out.println("OutOfMemoryError after ~" + mb + " MB (try: java -Xmx256m Main.java)");
        }
        System.out.println("class loader: " + Main.class.getClassLoader());
    }
}`,
                    k: "This service leaks memory: <code>static Map&lt;String, byte[]&gt; CACHE = new HashMap&lt;&gt;()</code> stores a report for every request id forever. Rewrite it as a <b>bounded, thread-safe</b> cache that keeps at most 1,000 entries (evicting the least recently used), and explain in a comment what you would use in production instead.",
                    s: `import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

public class Main {
    // Bounded LRU + synchronized wrapper. In production use a real cache library such as
    // Caffeine (size/time-based eviction, stats, high concurrency) or an external cache (Redis),
    // and size it from measured hit rates and memory.
    static final int MAX = 1_000;
    static final Map<String, byte[]> CACHE = Collections.synchronizedMap(
        new LinkedHashMap<String, byte[]>(16, 0.75f, true) {
            @Override protected boolean removeEldestEntry(Map.Entry<String, byte[]> eldest) {
                return size() > MAX;
            }
        });

    static byte[] report(String requestId) {
        return CACHE.computeIfAbsent(requestId, id -> new byte[10_000]);
    }

    public static void main(String[] args) {
        for (int i = 0; i < 100_000; i++) report("req-" + i);
        System.out.println("cache size: " + CACHE.size());   // stays at 1000
    }
}`
                },
                {
                    id: "jgc", t: "Garbage collection", m: 30, b: `<ul><li>GC finds objects <b>reachable</b> from GC roots (thread stacks, static fields, JNI refs) and reclaims the rest. Circular references are not a problem.</li><li><b>Generational hypothesis</b>: most objects die young. Minor GCs clean the young generation cheaply; survivors get promoted to the old generation.</li><li><b>G1</b> (default since Java 9): region-based, mostly concurrent, targets a pause goal (<code>-XX:MaxGCPauseMillis=200</code>). Good general choice.</li><li><b>ZGC</b> (generational since Java 21, <code>-XX:+UseZGC</code>): sub-millisecond pauses regardless of heap size, at some throughput/CPU cost — for latency-sensitive services and huge heaps. <b>Shenandoah</b> is similar.</li><li><b>Parallel GC</b>: maximum throughput, longer pauses — batch jobs. <b>Serial</b>: tiny heaps/containers.</li><li>Basics: set <code>-Xms</code> = <code>-Xmx</code> for servers; in containers the JVM respects memory limits (<code>-XX:MaxRAMPercentage=75</code>); enable logs with <code>-Xlog:gc*:file=gc.log</code>.</li><li>The best tuning is allocating less: avoid needless boxing, temporary collections and huge object graphs.</li></ul>`,
                    c: `import java.lang.management.GarbageCollectorMXBean;
import java.lang.management.ManagementFactory;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<int[]> survivors = new ArrayList<>();
        for (int i = 0; i < 2_000_000; i++) {
            int[] garbage = new int[64];                  // dies young
            if (i % 1000 == 0) survivors.add(garbage);    // a few survive
        }
        System.out.println("survivors kept: " + survivors.size());
        for (GarbageCollectorMXBean gc : ManagementFactory.getGarbageCollectorMXBeans()) {
            System.out.printf("%-25s collections=%d time=%d ms%n", gc.getName(), gc.getCollectionCount(), gc.getCollectionTime());
        }
        // Try: java -XX:+UseZGC Main.java      or      java -Xlog:gc Main.java
    }
}`,
                    k: "You run a latency-sensitive payments API (p99 target 50 ms) in a container with 8 GB memory. Users see occasional 800 ms spikes, and GC logs show long G1 mixed/full pauses. Write the JVM flags you'd try and the steps you'd follow (as comments in a small program or plain text).",
                    s: `public class Main {
    public static void main(String[] args) {
        System.out.println(String.join(System.lineSeparator(),
            "1. Confirm it's GC: correlate latency spikes with -Xlog:gc*:file=gc.log:time,uptime pauses (or JFR).",
            "2. Check for a Full GC cause: heap too small / humongous allocations / metaspace / System.gc() calls.",
            "3. Size the heap for the container: -XX:MaxRAMPercentage=70 (leave room for metaspace, threads, buffers),",
            "   and -Xms equal to -Xmx (or InitialRAMPercentage) to avoid resize pauses.",
            "4. Try ZGC for low pause times: -XX:+UseZGC (generational by default on recent JDKs).",
            "   Or stay on G1 and tune: -XX:MaxGCPauseMillis=50, check humongous objects (raise G1HeapRegionSize).",
            "5. Reduce allocation: profile with JFR / async-profiler allocation mode, fix hot paths (boxing, big temp objects).",
            "6. Load-test before/after and compare p99, CPU and throughput; roll out gradually."));
    }
}`
                },
                {
                    id: "jprof", t: "Profiling & troubleshooting production JVMs", m: 25, b: `<table><tr><th>Symptom</th><th>Tools & first steps</th></tr><tr><td>High CPU</td><td>Find the hot thread (<code>top -H</code>), take thread dumps (<code>jcmd PID Thread.print</code>) a few seconds apart, or profile with <b>async-profiler</b> / <b>JFR</b> and read the flame graph.</td></tr><tr><td>Memory growth / OOM</td><td>Run with <code>-XX:+HeapDumpOnOutOfMemoryError</code>; take a heap dump (<code>jcmd PID GC.heap_dump file.hprof</code>); open in <b>Eclipse MAT</b> — dominator tree, leak suspects.</td></tr><tr><td>Slow / stuck requests</td><td>Thread dumps: look for BLOCKED threads on the same lock, pools exhausted waiting on a downstream, deadlocks (reported automatically).</td></tr><tr><td>GC pauses</td><td>GC logs, JFR GC events; check allocation rate and old-gen growth.</td></tr></table><ul><li><b>JFR</b> (Java Flight Recorder) is built in and safe for production: <code>jcmd PID JFR.start duration=60s filename=rec.jfr</code>; analyze in JDK Mission Control.</li><li>Microbenchmarks: use <b>JMH</b> — naive timing loops are fooled by JIT warm-up and dead-code elimination.</li><li>Expose metrics (Micrometer: heap, GC, threads, pools) and alert before users notice.</li></ul>`,
                    c: `# These are shell commands, not Java. Find the process id first:
jcmd                                   # lists running JVMs with their PIDs

# Thread dump (three of them, 5 s apart, to spot stuck threads)
jcmd <PID> Thread.print > dump1.txt

# Flight recording for 60 seconds, then open rec.jfr in JDK Mission Control
jcmd <PID> JFR.start duration=60s filename=rec.jfr

# Heap usage summary and a full heap dump for Eclipse MAT
jcmd <PID> GC.heap_info
jcmd <PID> GC.heap_dump /tmp/heap.hprof

# Start options worth having on every production JVM
java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/dumps \\
     -Xlog:gc*:file=/logs/gc.log:time,uptime:filecount=5,filesize=20m \\
     -XX:MaxRAMPercentage=70 -jar app.jar`,
                    k: "Write a short runbook: a Java service's CPU is stuck at 100% and latency is high, but there's no deploy or traffic change. List the steps and commands you'd use, in order, and what you'd look for at each step.",
                    s: `1. Check whether it's GC: GC logs / JFR / jstat -gcutil <PID> 1s.
   Continuous GC with an almost-full old gen = memory leak or too-small heap -> heap dump + MAT.
2. If not GC: find hot threads with top -H -p <PID>, convert the thread id to hex,
   and find it in jcmd <PID> Thread.print (take 3 dumps 5 s apart).
3. Look for: infinite loops, catastrophic regex backtracking, hot spinning (busy-wait loops),
   lock contention (many threads RUNNABLE/BLOCKED on the same monitor), huge JSON serialization.
4. Profile for 60 s with async-profiler (CPU mode) or JFR and read the flame graph for the widest stacks.
5. Correlate with inputs: a specific request type or payload (logs, traces), cache expiry stampede,
   a scheduled job, or a dependency change.
6. Mitigate first (scale out, disable the feature flag, rate-limit the bad input), then fix and add a test
   and an alert on the signal you used.`
                }
            ],
            iq: [
                ["B", `What's the difference between stack and heap memory in Java?`, `<p>Each thread has its own stack holding method frames, local primitives and references; it's freed automatically when methods return. The heap is shared and holds all objects; it's managed by the garbage collector.</p>`],
                ["B", `Can you force garbage collection?`, `<p><code>System.gc()</code> only requests it; the JVM may ignore it (or it may trigger an expensive full GC). Production code shouldn't call it; fix allocation patterns and sizing instead.</p>`],
                ["S", `Explain how G1 works and how it differs from ZGC.`, `<p>G1 divides the heap into equal regions assigned to young/old roles, does concurrent marking, and evacuates (copies) the regions with the most garbage first during pauses, trying to meet a pause-time goal — good balance of throughput and latency. ZGC does almost all work, including relocation, concurrently using colored pointers and load barriers, so pauses stay sub-millisecond regardless of heap size, at the cost of some CPU and throughput. Choose ZGC for strict latency or very large heaps.</p>`],
                ["S", `How do you find a memory leak in a production Java service?`, `<p>Confirm the trend (old-gen usage after GC keeps rising), capture heap dumps (ideally two, some time apart, or on OOM), and analyze in Eclipse MAT: dominator tree, leak suspects, paths to GC roots for the largest retained sets. Typical culprits: unbounded caches/maps, listeners not removed, ThreadLocals in thread pools, classloader leaks on redeploy, unclosed resources, and queues growing faster than consumers. Fix, add bounds/eviction, and add metrics.</p>`],
                ["S", `What is the JIT, and why does a JVM service get faster after startup?`, `<p>Bytecode is first interpreted; frequently executed methods are compiled to native code by C1 (fast compile) and later C2 (heavily optimized using runtime profile data: inlining, escape analysis, loop optimizations, devirtualization). Until hot paths are compiled the service is slower ("warm-up"). Mitigations: warm-up traffic before taking load, CDS/AppCDS, CRaC, or GraalVM native images for fast startup.</p>`],
                ["S", `Your Java container keeps getting OOM-killed by Kubernetes, but there's no OutOfMemoryError in the logs. Why?`, `<p>The process's total memory (heap + metaspace + thread stacks + code cache + direct/native buffers + GC overhead) exceeds the container limit, so the kernel kills it — the JVM never throws. Fix: size the heap as a percentage of the container (<code>MaxRAMPercentage</code> ~60–75%), cap direct memory and threads, check native leaks with Native Memory Tracking (<code>-XX:NativeMemoryTracking=summary</code>, <code>jcmd VM.native_memory</code>), and set realistic limits.</p>`],
                ["S", `How does class loading work, and what is a classloader leak?`, `<p>Loaders form a hierarchy (bootstrap, platform, application, plus custom ones in app servers/plugins) using parent-first delegation; a class is identified by its name plus its loader. A classloader leak happens when something outside a discarded loader (a static field, a ThreadLocal, a registered driver, a running thread) still references one of its classes, so the loader and all its classes can't be collected — metaspace grows on each redeploy until OOM.</p>`]
            ]
        },
        {
            id: "jd", t: "Design & Testing", d: "SOLID, design patterns, and testing with JUnit 5 and Mockito.", L: [
                {
                    id: "jsolid", t: "SOLID & design patterns", m: 30, b: `<ul><li><b>S</b>ingle responsibility — one reason to change. <b>O</b>pen/closed — extend behaviour without editing stable code (new strategy class, not another <code>if</code>). <b>L</b>iskov substitution — subtypes must honour the parent's contract. <b>I</b>nterface segregation — small, focused interfaces. <b>D</b>ependency inversion — depend on abstractions; inject implementations (Spring does this for you).</li><li>Patterns you'll be asked about: <b>Strategy</b> (swap algorithms — often just a lambda), <b>Factory</b>, <b>Builder</b> (many optional parameters), <b>Singleton</b> (prefer an enum or a DI-managed bean), <b>Observer</b> (events), <b>Decorator</b> (wrap to add behaviour — Java I/O streams), <b>Adapter</b>, <b>Template Method</b>, <b>Proxy</b> (Spring AOP, transactions).</li><li>Patterns are vocabulary, not goals — apply them to remove real duplication or coupling.</li></ul>`,
                    c: `import java.util.Map;
import java.util.function.DoubleUnaryOperator;

public class Main {
    // Strategy: pricing rules as interchangeable functions
    enum Plan { FREE, PRO, ENTERPRISE }
    static final Map<Plan, DoubleUnaryOperator> PRICING = Map.of(
        Plan.FREE, amount -> amount,
        Plan.PRO, amount -> amount * 0.9,
        Plan.ENTERPRISE, amount -> Math.max(0, amount * 0.8 - 100));

    // Builder: readable construction with many optional fields
    static final class HttpRequest {
        final String url, method; final int timeoutMs; final boolean retry;
        private HttpRequest(Builder b) { url = b.url; method = b.method; timeoutMs = b.timeoutMs; retry = b.retry; }
        static Builder builder(String url) { return new Builder(url); }
        @Override public String toString() { return method + " " + url + " timeout=" + timeoutMs + " retry=" + retry; }

        static final class Builder {
            private final String url; private String method = "GET"; private int timeoutMs = 5000; private boolean retry;
            private Builder(String url) { this.url = url; }
            Builder method(String m) { method = m; return this; }
            Builder timeoutMs(int t) { timeoutMs = t; return this; }
            Builder retry(boolean r) { retry = r; return this; }
            HttpRequest build() { return new HttpRequest(this); }
        }
    }

    public static void main(String[] args) {
        for (Plan p : Plan.values()) System.out.println(p + " pays " + PRICING.get(p).applyAsDouble(1000));
        System.out.println(HttpRequest.builder("https://api.example.com/orders").method("POST").retry(true).build());
    }
}`,
                    k: "Refactor this code using the <b>Strategy</b> pattern so new shipping methods can be added without editing <code>cost</code>: <code>double cost(String method, double kg) { if (method.equals(\"standard\")) return 50 + 10 * kg; else if (method.equals(\"express\")) return 120 + 15 * kg; else if (method.equals(\"pickup\")) return 0; throw new IllegalArgumentException(); }</code>",
                    s: `import java.util.HashMap;
import java.util.Map;

public class Main {
    interface ShippingStrategy { double cost(double kg); }

    static final class ShippingCalculator {
        private final Map<String, ShippingStrategy> strategies = new HashMap<>();

        ShippingCalculator register(String method, ShippingStrategy strategy) {
            strategies.put(method, strategy);
            return this;
        }

        double cost(String method, double kg) {
            ShippingStrategy s = strategies.get(method);
            if (s == null) throw new IllegalArgumentException("unknown shipping method: " + method);
            return s.cost(kg);
        }
    }

    public static void main(String[] args) {
        ShippingCalculator calc = new ShippingCalculator()
            .register("standard", kg -> 50 + 10 * kg)
            .register("express", kg -> 120 + 15 * kg)
            .register("pickup", kg -> 0)
            .register("drone", kg -> 200 + 5 * kg);          // new method: no existing code changed
        System.out.println(calc.cost("express", 2) + " " + calc.cost("drone", 1));
    }
}`
                },
                {
                    id: "jtest", t: "Testing with JUnit 5 & Mockito", m: 30, b: `<ul><li><b>JUnit 5</b>: <code>@Test</code>, <code>assertEquals</code>, <code>assertThrows</code>, <code>assertAll</code>, <code>@BeforeEach</code>, <code>@ParameterizedTest</code> with <code>@CsvSource</code>/<code>@MethodSource</code>, <code>@Nested</code>, <code>@DisplayName</code>. AssertJ (<code>assertThat(x).isEqualTo(...)</code>) gives readable assertions.</li><li><b>Mockito</b>: <code>mock()</code> / <code>@Mock</code>, stub with <code>when(...).thenReturn(...)</code>, check interactions with <code>verify(...)</code>, capture arguments with <code>ArgumentCaptor</code>. Mock collaborators at boundaries (repositories, HTTP clients) — not value objects or the class under test.</li><li><b>Test pyramid</b>: many fast unit tests, fewer integration tests (real database via <b>Testcontainers</b>), few end-to-end tests.</li><li>Good tests: one behaviour each, Arrange–Act–Assert, deterministic (inject <code>Clock</code>, no sleeps), independent, fast.</li><li>Build tools: <b>Maven</b> (<code>pom.xml</code>, convention-based lifecycle: <code>mvn test</code>, <code>mvn package</code>) or <b>Gradle</b> (<code>build.gradle(.kts)</code>, faster incremental builds: <code>./gradlew test</code>).</li></ul><div class="tip">Test code needs JUnit 5 and Mockito on the classpath (a Maven or Gradle project), so it doesn't run as a single file.</div>`,
                    c: `// src/test/java/com/shop/PriceServiceTest.java  (needs junit-jupiter + mockito-junit-jupiter)
package com.shop;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PriceServiceTest {

    @Mock ProductRepository repository;          // collaborator: mocked
    @InjectMocks PriceService service;           // class under test: real

    @Test
    void appliesTenPercentDiscountForProCustomers() {
        when(repository.findPrice("SKU-1")).thenReturn(Optional.of(1000.0));

        double price = service.priceFor("SKU-1", "PRO");

        assertEquals(900.0, price, 0.001);
        verify(repository).findPrice("SKU-1");
    }

    @Test
    void throwsWhenProductIsMissing() {
        when(repository.findPrice("NOPE")).thenReturn(Optional.empty());
        var ex = assertThrows(IllegalArgumentException.class, () -> service.priceFor("NOPE", "FREE"));
        assertTrue(ex.getMessage().contains("NOPE"));
    }

    @ParameterizedTest
    @CsvSource({"FREE, 1000.0", "PRO, 900.0", "ENTERPRISE, 800.0"})
    void pricesPerPlan(String plan, double expected) {
        when(repository.findPrice("SKU-1")).thenReturn(Optional.of(1000.0));
        assertEquals(expected, service.priceFor("SKU-1", plan), 0.001);
    }
}`,
                    k: "An <code>OrderService.place(order)</code> saves the order through an <code>OrderRepository</code> and then calls <code>EmailClient.sendConfirmation(email)</code>; if saving throws, no email must be sent. Write two Mockito tests: the happy path (verify the email is sent once with the right address) and the failure path (verify the email client is never called).",
                    s: `@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock OrderRepository repository;
    @Mock EmailClient emailClient;
    @InjectMocks OrderService service;

    @Test
    void sendsConfirmationAfterSaving() {
        Order order = new Order("A-1", "asha@mail.com");
        when(repository.save(order)).thenReturn(order);

        service.place(order);

        InOrder inOrder = inOrder(repository, emailClient);
        inOrder.verify(repository).save(order);
        inOrder.verify(emailClient, times(1)).sendConfirmation("asha@mail.com");
    }

    @Test
    void doesNotEmailWhenSaveFails() {
        Order order = new Order("A-2", "ravi@mail.com");
        when(repository.save(order)).thenThrow(new IllegalStateException("db down"));

        assertThrows(IllegalStateException.class, () -> service.place(order));

        verifyNoInteractions(emailClient);
    }
}`
                }
            ],
            iq: [
                ["B", `What are the SOLID principles?`, `<p>Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion — guidelines for code that's easy to change: small focused classes, extension without modification, substitutable subtypes, focused interfaces, and depending on abstractions.</p>`],
                ["B", `Mock vs stub vs spy?`, `<p>A stub returns canned answers. A mock also records interactions so you can verify calls. A spy wraps a real object, calling real methods unless stubbed. In Mockito, <code>mock()</code> serves as both stub and mock; <code>spy()</code> creates spies.</p>`],
                ["S", `How do you implement a thread-safe singleton, and why might you avoid singletons?`, `<p>Best: an enum singleton (serialization- and reflection-safe) or the initialization-on-demand holder idiom (lazy, no locking); double-checked locking needs a volatile field. But global singletons hide dependencies, make testing hard and create shared mutable state; in modern apps let the DI container manage single instances (Spring beans are singletons by default) and inject them.</p>`],
                ["S", `Explain the Liskov Substitution Principle with a violation example.`, `<p>Subtypes must be usable wherever the parent type is expected without breaking correctness. Classic violation: Square extends Rectangle — setting width also changes height, so code that sets width=5, height=4 and expects area 20 breaks. Another: a read-only list subclass that throws on <code>add</code>. Fix with composition or a different abstraction.</p>`],
                ["S", `What makes a test suite fast and trustworthy in a large Java codebase?`, `<p>Mostly pure unit tests without Spring context or I/O; integration tests with real dependencies via Testcontainers but shared/reused containers and context caching; deterministic time (injected Clock) and IDs; no Thread.sleep (use Awaitility); isolated data per test; quarantining and fixing flaky tests; parallel execution; and mutation testing (PIT) occasionally to check assertions really detect bugs.</p>`],
                ["S", `How do you decide what to mock?`, `<p>Mock things you don't own or that are slow/non-deterministic at the boundaries: external HTTP APIs, message brokers, clocks, sometimes repositories in unit tests. Don't mock value objects, simple collaborators, or the class under test. Over-mocking couples tests to implementation details — prefer testing behaviour through public APIs and using fakes or real lightweight implementations where possible.</p>`]
            ]
        }
    ]
};
