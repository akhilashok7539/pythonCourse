// "Spring Boot" course data, loaded by course.html?c=spring. Code is read-only here: it belongs in a
// Spring Boot project (create one at start.spring.io with Java 21, Maven or Gradle).
(window.PYML_DATA = window.PYML_DATA || {}).spring = {
    runtime: "none",
    offline: "Spring Boot code runs inside a Spring Boot project: create one at start.spring.io (Java 21; add Web, Validation, Data JPA, Security, Actuator as needed), paste the classes in, and run ./mvnw spring-boot:run.",
    hero: {
        h: "Spring Boot from dependency injection to production microservices",
        p: "IoC and auto-configuration, REST APIs, validation and errors, JPA and transactions, security with JWT, testing with Testcontainers, observability, messaging, resilience and deployment — plus senior interview questions after every module."
    },
    band: {h: "Build along in a real project", p: "Create a project at start.spring.io (Java 21, Spring Boot 3.x or newer) and add each lesson's code. Examples use the current Spring Boot programming model; package names are jakarta.* (Boot 3+)."},
    M: [
        {
            id: "sb1", t: "Spring Core & Boot Basics", d: "Inversion of control, beans, auto-configuration, starters, properties and profiles.", L: [
                {
                    id: "sbioc", t: "IoC, dependency injection & beans", m: 30, b: `<p><b>Inversion of Control</b>: instead of classes creating their dependencies, the Spring <b>container</b> (ApplicationContext) creates objects (<b>beans</b>), wires them together and manages their lifecycle.</p><ul><li>Declare beans with stereotypes found by component scanning — <code>@Component</code>, <code>@Service</code>, <code>@Repository</code> (adds exception translation), <code>@Controller</code>/<code>@RestController</code> — or with <code>@Bean</code> methods in a <code>@Configuration</code> class (for third-party classes).</li><li><b>Constructor injection</b> is preferred: dependencies are explicit, fields can be final, and tests can call the constructor. A single constructor needs no <code>@Autowired</code>. Avoid field injection.</li><li>Multiple candidates: <code>@Primary</code>, <code>@Qualifier("name")</code>, or inject <code>List&lt;PaymentGateway&gt;</code> to get them all.</li><li><b>Scopes</b>: <code>singleton</code> (default — one per container, so beans must be stateless/thread-safe), <code>prototype</code> (new per injection), <code>request</code>, <code>session</code>.</li><li>Lifecycle: constructor → dependency injection → <code>@PostConstruct</code> → in use → <code>@PreDestroy</code>. <code>BeanPostProcessor</code>s wrap beans in proxies (transactions, security, caching, async).</li><li>Circular dependencies fail by default since Boot 2.6 — usually a design smell; break them by extracting a third bean or using events.</li></ul>`,
                    c: `// PaymentGateway.java
public interface PaymentGateway {
    String charge(String customerId, long amountPaise);
}

// RazorpayGateway.java
@Component
@Primary                                   // default choice when several gateways exist
class RazorpayGateway implements PaymentGateway {
    public String charge(String customerId, long amountPaise) { return "rzp_" + customerId; }
}

// StripeGateway.java
@Component("stripe")
class StripeGateway implements PaymentGateway {
    public String charge(String customerId, long amountPaise) { return "str_" + customerId; }
}

// CheckoutService.java — constructor injection, no @Autowired needed
@Service
public class CheckoutService {
    private final PaymentGateway defaultGateway;
    private final PaymentGateway stripe;
    private final Clock clock;

    public CheckoutService(PaymentGateway defaultGateway,
                           @Qualifier("stripe") PaymentGateway stripe,
                           Clock clock) {
        this.defaultGateway = defaultGateway;
        this.stripe = stripe;
        this.clock = clock;
    }

    public String checkout(String customerId, long amountPaise, boolean international) {
        PaymentGateway gateway = international ? stripe : defaultGateway;
        return gateway.charge(customerId, amountPaise) + " at " + clock.instant();
    }
}

// AppConfig.java — @Bean for classes you don't own
@Configuration
class AppConfig {
    @Bean
    Clock clock() { return Clock.systemUTC(); }
}`,
                    k: "You have three <code>NotificationSender</code> beans (email, SMS, push). Write a <code>NotificationService</code> that receives <b>all</b> of them through constructor injection and sends a message through every sender whose <code>supports(channel)</code> returns true.",
                    s: `public interface NotificationSender {
    boolean supports(String channel);
    void send(String to, String message);
}

@Component class EmailSender implements NotificationSender {
    public boolean supports(String channel) { return channel.equals("email"); }
    public void send(String to, String message) { /* ... */ }
}
@Component class SmsSender implements NotificationSender {
    public boolean supports(String channel) { return channel.equals("sms"); }
    public void send(String to, String message) { /* ... */ }
}
@Component class PushSender implements NotificationSender {
    public boolean supports(String channel) { return channel.equals("push"); }
    public void send(String to, String message) { /* ... */ }
}

@Service
public class NotificationService {
    private final List<NotificationSender> senders;     // Spring injects every implementation

    public NotificationService(List<NotificationSender> senders) {
        this.senders = senders;
    }

    public int notify(String to, String message, Set<String> channels) {
        int sent = 0;
        for (NotificationSender sender : senders) {
            if (channels.stream().anyMatch(sender::supports)) {
                sender.send(to, message);
                sent++;
            }
        }
        return sent;
    }
}`
                },
                {
                    id: "sbauto", t: "Auto-configuration & starters", m: 25, b: `<ul><li><code>@SpringBootApplication</code> = <code>@SpringBootConfiguration</code> + <code>@EnableAutoConfiguration</code> + <code>@ComponentScan</code> (of the class's package and sub-packages — keep it in your root package).</li><li><b>Starters</b> (<code>spring-boot-starter-web</code>, <code>-data-jpa</code>, <code>-security</code>…) are curated dependency sets with compatible versions managed by the Boot parent/BOM.</li><li><b>Auto-configuration</b>: Boot ships many <code>@AutoConfiguration</code> classes (listed in <code>META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports</code>). Each is guarded by conditions — <code>@ConditionalOnClass</code> (library on the classpath), <code>@ConditionalOnMissingBean</code> (you didn't define your own), <code>@ConditionalOnProperty</code>.</li><li>So defining your own bean (e.g. an <code>ObjectMapper</code> or <code>DataSource</code>) makes Boot back off.</li><li>See what was applied and why: run with <code>--debug</code> (conditions report) or the actuator <code>/actuator/conditions</code> endpoint. Exclude with <code>@SpringBootApplication(exclude = ...)</code>.</li><li>You can write your own auto-configuration + starter to share setup across many services.</li></ul>`,
                    c: `@SpringBootApplication                     // in the root package, e.g. com.shop
public class ShopApplication {
    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }
}

// A custom auto-configuration, as a company starter would ship it:
@AutoConfiguration
@ConditionalOnClass(AuditClient.class)                 // only if the library is on the classpath
@EnableConfigurationProperties(AuditProperties.class)
public class AuditAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean                          // back off if the app defines its own
    @ConditionalOnProperty(prefix = "audit", name = "enabled", havingValue = "true", matchIfMissing = true)
    AuditClient auditClient(AuditProperties props) {
        return new AuditClient(props.endpoint(), props.timeout());
    }
}

// src/main/resources/META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
// com.acme.audit.AuditAutoConfiguration`,
                    k: "Your team wants Boot's auto-configured <code>ObjectMapper</code> to stop failing on unknown JSON properties and to write dates as ISO strings — without replacing the whole mapper. Show the two ways to do it (properties and a customizer bean).",
                    s: `# 1) application.yml — Boot binds these into its auto-configured ObjectMapper
spring:
  jackson:
    deserialization:
      fail-on-unknown-properties: false
    serialization:
      write-dates-as-timestamps: false

// 2) A customizer bean: tweaks Boot's mapper instead of replacing it,
//    so the other auto-configured modules and settings are kept.
@Configuration
class JacksonConfig {
    @Bean
    Jackson2ObjectMapperBuilderCustomizer jsonCustomizer() {
        return builder -> builder
            .failOnUnknownProperties(false)
            .featuresToDisable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
    }
}
// Defining your own @Bean ObjectMapper instead would make Boot back off entirely
// (@ConditionalOnMissingBean) and you'd lose its defaults.
// (Boot 4 moves to Jackson 3, where the customizer type is JsonMapperBuilderCustomizer.)`
                },
                {
                    id: "sbconfig", t: "Configuration, profiles & properties", m: 25, b: `<ul><li>Externalized configuration: <code>application.yml</code>/<code>.properties</code>, profile files (<code>application-prod.yml</code>), environment variables (<code>SPRING_DATASOURCE_URL</code>), command-line args, config trees (Kubernetes secrets). Later sources override earlier ones — env vars and command-line args beat files.</li><li><b>Type-safe config</b>: bind a prefix to a record with <code>@ConfigurationProperties</code> and validate it with <code>@Validated</code> — preferred over scattering <code>@Value("\${...}")</code>.</li><li><b>Profiles</b>: activate with <code>spring.profiles.active=prod</code>; <code>@Profile("dev")</code> on beans; profile groups.</li><li><b>Secrets</b> never go in the repo: inject via environment, a secrets manager or Vault.</li><li>Fail fast: validated properties stop the app at startup with a clear message instead of failing at 2 a.m.</li></ul>`,
                    c: `# application.yml
shop:
  payment:
    base-url: https://api.payments.example.com
    timeout: 3s
    max-retries: 2
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/shop
    username: shop
    password: \${DB_PASSWORD}              # from the environment, never committed
---
spring:
  config:
    activate:
      on-profile: prod
shop:
  payment:
    timeout: 2s

// PaymentProperties.java — immutable, validated, type-safe
@Validated
@ConfigurationProperties(prefix = "shop.payment")
public record PaymentProperties(
        @NotNull URI baseUrl,
        @NotNull Duration timeout,
        @Min(0) @Max(5) int maxRetries) {}

// ShopApplication.java
@SpringBootApplication
@ConfigurationPropertiesScan               // registers all @ConfigurationProperties records
public class ShopApplication { /* main */ }

// Usage: inject like any bean
@Service
class PaymentClient {
    private final PaymentProperties props;
    PaymentClient(PaymentProperties props) { this.props = props; }
}`,
                    k: "Add a feature flag <code>shop.features.new-checkout</code> (default false) and a <code>@Configuration</code> that registers <code>NewCheckoutFlow</code> as the <code>CheckoutFlow</code> bean when the flag is true, and <code>LegacyCheckoutFlow</code> otherwise. Also enable the flag only in the <code>staging</code> profile.",
                    s: `// CheckoutConfig.java
@Configuration
class CheckoutConfig {

    @Bean
    @ConditionalOnProperty(prefix = "shop.features", name = "new-checkout", havingValue = "true")
    CheckoutFlow newCheckoutFlow() {
        return new NewCheckoutFlow();
    }

    @Bean
    @ConditionalOnMissingBean(CheckoutFlow.class)      // fallback when the flag is off/missing
    CheckoutFlow legacyCheckoutFlow() {
        return new LegacyCheckoutFlow();
    }
}

# application.yml
shop:
  features:
    new-checkout: false

# application-staging.yml   (active with spring.profiles.active=staging)
shop:
  features:
    new-checkout: true

// Note: @ConditionalOnMissingBean is reliable in auto-configuration classes; in your own
// @Configuration, an explicit havingValue = "false" + matchIfMissing = true condition on the
// legacy bean is the more robust choice.`
                }
            ],
            iq: [
                ["B", `What is dependency injection and why use it?`, `<p>Objects receive their dependencies from outside (the container) instead of creating them. It decouples code from concrete implementations, makes testing easy (pass mocks/fakes), and lets the framework add cross-cutting behaviour (transactions, security) via proxies.</p>`],
                ["B", `What does @SpringBootApplication do?`, `<p>It combines <code>@SpringBootConfiguration</code> (a configuration class), <code>@EnableAutoConfiguration</code> (apply auto-configurations based on the classpath and properties) and <code>@ComponentScan</code> (scan the package and sub-packages for components).</p>`],
                ["B", `@Component vs @Service vs @Repository vs @Controller?`, `<p>All register beans via component scanning. <code>@Service</code> and <code>@Controller</code> mark intent (and @Controller enables MVC handling); <code>@Repository</code> also enables translation of persistence exceptions into Spring's DataAccessException hierarchy.</p>`],
                ["S", `Explain how Spring Boot auto-configuration works internally.`, `<p>@EnableAutoConfiguration imports candidates listed in <code>AutoConfiguration.imports</code> files on the classpath. Each is a configuration class guarded by conditions (@ConditionalOnClass, @ConditionalOnMissingBean, @ConditionalOnProperty, @ConditionalOnWebApplication…), evaluated after user configuration so user beans take precedence. Ordering uses @AutoConfiguration(before/after). Properties are bound via @ConfigurationProperties. The conditions report (--debug or /actuator/conditions) shows what matched and why.</p>`],
                ["S", `Why is constructor injection preferred over field injection?`, `<p>Dependencies are explicit and required, fields can be final (immutability, thread-safety), the class is usable and testable without Spring or reflection, too many constructor parameters reveal design problems, and circular dependencies fail fast. Field injection hides dependencies and needs reflection in tests.</p>`],
                ["S", `Singleton beans are shared across threads. What are the implications?`, `<p>One instance serves all requests concurrently, so beans must be stateless or use thread-safe state (immutable fields, concurrent collections, atomics). Never keep request-specific data in fields. Injecting a request/prototype-scoped bean into a singleton needs a scoped proxy or ObjectProvider, otherwise you get the same instance forever.</p>`],
                ["S", `How does Spring resolve property values, and how do you manage secrets per environment?`, `<p>Properties come from an ordered list of PropertySources: defaults, application.yml, profile-specific files, OS environment variables, Java system properties, command-line args (highest among common ones), with relaxed binding (SHOP_PAYMENT_TIMEOUT → shop.payment.timeout). Secrets come from environment variables injected by the platform, Kubernetes secrets mounted as config trees, or a secret manager/Vault integration — never committed, with rotation support and validation at startup.</p>`],
                ["S", `How do you create a reusable starter for 30 microservices?`, `<p>Create an auto-configuration module with @AutoConfiguration classes guarded by conditions (@ConditionalOnClass, @ConditionalOnMissingBean, @ConditionalOnProperty so services can override or disable), typed @ConfigurationProperties with metadata for IDE hints, registration in AutoConfiguration.imports, plus a starter module that pulls the dependencies. Version it, test it with ApplicationContextRunner, and document defaults.</p>`]
            ]
        },
        {
            id: "sb2", t: "Building REST APIs", d: "Controllers, DTOs, validation, consistent errors, pagination and API documentation.", L: [
                {
                    id: "sbrest", t: "Controllers & request handling", m: 30, b: `<ul><li><code>@RestController</code> = <code>@Controller</code> + <code>@ResponseBody</code>: return values are serialized to JSON by Jackson.</li><li>Mappings: <code>@GetMapping("/orders/{id}")</code>, <code>@PostMapping</code>, <code>@PutMapping</code>, <code>@PatchMapping</code>, <code>@DeleteMapping</code>; inputs via <code>@PathVariable</code>, <code>@RequestParam</code>, <code>@RequestBody</code>, <code>@RequestHeader</code>.</li><li>Use <b>DTOs</b> (records) for requests and responses — never expose JPA entities directly (lazy-loading errors, leaking internal fields, mass-assignment).</li><li>Return correct status codes: 201 Created with a <code>Location</code> header for POST, 204 No Content for DELETE, 404 for missing resources — <code>ResponseEntity</code> gives full control.</li><li>Keep controllers thin: map HTTP ↔ DTOs and delegate business logic to services.</li><li>The request thread model: one thread per request (servlet stack) — or virtual threads with <code>spring.threads.virtual.enabled=true</code>. WebFlux is the reactive alternative.</li></ul>`,
                    c: `// DTOs
public record CreateOrderRequest(String customerId, List<Item> items) {
    public record Item(String sku, int quantity) {}
}
public record OrderResponse(String id, String status, long totalPaise) {}

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    private final OrderService orders;

    public OrderController(OrderService orders) { this.orders = orders; }

    @GetMapping("/{id}")
    public OrderResponse get(@PathVariable String id) {
        return orders.find(id);                        // throws OrderNotFoundException -> 404 (next lesson)
    }

    @GetMapping
    public List<OrderResponse> byStatus(@RequestParam(defaultValue = "PLACED") String status) {
        return orders.findByStatus(status);
    }

    @PostMapping
    public ResponseEntity<OrderResponse> create(@RequestBody CreateOrderRequest request,
                                                UriComponentsBuilder uri) {
        OrderResponse created = orders.create(request);
        URI location = uri.path("/api/v1/orders/{id}").buildAndExpand(created.id()).toUri();
        return ResponseEntity.created(location).body(created);       // 201 + Location
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void cancel(@PathVariable String id) {
        orders.cancel(id);
    }
}`,
                    k: "Add an endpoint <code>PATCH /api/v1/orders/{id}/status</code> that accepts <code>{\"status\": \"SHIPPED\"}</code>, returns 200 with the updated order, and 409 Conflict (with a message) when the transition isn't allowed (e.g. CANCELLED → SHIPPED). Keep the transition rules in the service.",
                    s: `public record UpdateStatusRequest(String status) {}

// OrderController.java
@PatchMapping("/{id}/status")
public OrderResponse updateStatus(@PathVariable String id, @RequestBody UpdateStatusRequest request) {
    return orders.changeStatus(id, OrderStatus.valueOf(request.status()));
}

// OrderService.java
@Transactional
public OrderResponse changeStatus(String id, OrderStatus next) {
    Order order = repository.findById(id).orElseThrow(() -> new OrderNotFoundException(id));
    if (!order.getStatus().canMoveTo(next)) {
        throw new InvalidTransitionException(order.getStatus(), next);
    }
    order.setStatus(next);
    return toResponse(order);
}

// OrderStatus.java
public enum OrderStatus {
    PLACED, PAID, SHIPPED, DELIVERED, CANCELLED;
    boolean canMoveTo(OrderStatus next) {
        return switch (this) {
            case PLACED -> next == PAID || next == CANCELLED;
            case PAID -> next == SHIPPED || next == CANCELLED;
            case SHIPPED -> next == DELIVERED;
            case DELIVERED, CANCELLED -> false;
        };
    }
}

// Exception -> 409 (or map it in a @RestControllerAdvice, next lesson)
@ResponseStatus(HttpStatus.CONFLICT)
class InvalidTransitionException extends RuntimeException {
    InvalidTransitionException(OrderStatus from, OrderStatus to) {
        super("Cannot change order status from " + from + " to " + to);
    }
}`
                },
                {
                    id: "sbvalid", t: "Validation & error handling", m: 30, b: `<ul><li>Add <code>spring-boot-starter-validation</code>; annotate DTO fields (<code>@NotBlank</code>, <code>@Email</code>, <code>@Size</code>, <code>@Positive</code>, <code>@Valid</code> for nested objects) and the parameter with <code>@Valid</code>. Invalid bodies raise <code>MethodArgumentNotValidException</code> → 400.</li><li>Centralize error handling in a <code>@RestControllerAdvice</code> with <code>@ExceptionHandler</code> methods — one consistent error format for the whole API.</li><li>Use <b>Problem Details</b> (RFC 9457): Spring's <code>ProblemDetail</code> type (<code>type</code>, <code>title</code>, <code>status</code>, <code>detail</code>, <code>instance</code> + custom properties). Extending <code>ResponseEntityExceptionHandler</code> or setting <code>spring.mvc.problemdetails.enabled=true</code> makes Spring's own errors use it too.</li><li>Don't leak stack traces or internal messages for 500s; log them with a correlation id and return a generic message.</li><li>Validate at the edge (DTO) and enforce invariants in the domain/service and database constraints.</li></ul>`,
                    c: `public record CreateCustomerRequest(
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email String email,
        @Valid @NotNull Address address) {
    public record Address(@NotBlank String city, @Pattern(regexp = "\\\\d{6}") String pin) {}
}

@PostMapping("/api/v1/customers")
public ResponseEntity<CustomerResponse> create(@Valid @RequestBody CreateCustomerRequest request) { /* ... */ }

@RestControllerAdvice
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {

    @ExceptionHandler(OrderNotFoundException.class)
    ProblemDetail notFound(OrderNotFoundException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        pd.setTitle("Order not found");
        pd.setType(URI.create("https://api.shop.example/errors/order-not-found"));
        return pd;
    }

    @Override        // 400 for @Valid failures, with a field -> message map
    protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, "Validation failed");
        Map<String, String> errors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(e -> errors.put(e.getField(), e.getDefaultMessage()));
        pd.setProperty("errors", errors);
        return ResponseEntity.badRequest().body(pd);
    }

    @ExceptionHandler(Exception.class)
    ProblemDetail unexpected(Exception ex) {
        log.error("Unhandled error", ex);                  // full details in logs only
        return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR, "Something went wrong");
    }

    private static final Logger log = LoggerFactory.getLogger(ApiExceptionHandler.class);
}`,
                    k: "Write a custom constraint annotation <code>@ValidSku</code> that accepts strings like <code>SKU-12345</code> (\"SKU-\" + 5 digits), with its <code>ConstraintValidator</code>, and use it on <code>CreateOrderRequest.Item.sku</code>. Null values should be left to <code>@NotNull</code>.",
                    s: `@Documented
@Constraint(validatedBy = SkuValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidSku {
    String message() default "must look like SKU-12345";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

public class SkuValidator implements ConstraintValidator<ValidSku, String> {
    private static final Pattern SKU = Pattern.compile("SKU-\\\\d{5}");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        return value == null || SKU.matcher(value).matches();   // null handled by @NotNull
    }
}

public record CreateOrderRequest(@NotBlank String customerId, @NotEmpty List<@Valid Item> items) {
    public record Item(@NotNull @ValidSku String sku, @Positive int quantity) {}
}`
                },
                {
                    id: "sbapi", t: "API design: pagination, versioning & docs", m: 25, b: `<ul><li><b>Pagination</b>: accept a <code>Pageable</code> (<code>?page=0&amp;size=20&amp;sort=createdAt,desc</code>), cap the page size, and return a stable DTO (items + page metadata) rather than serializing Spring's <code>PageImpl</code> directly. For large or fast-changing tables use <b>keyset/cursor</b> pagination.</li><li><b>Versioning</b>: URI (<code>/api/v1</code>), header, or media type. Evolve compatibly — add optional fields, never change meaning or remove fields without a new version and a deprecation period. Spring Framework 7 / Boot 4 add built-in API versioning support.</li><li><b>Idempotency</b>: GET/PUT/DELETE are idempotent; make POSTs that create payments/orders idempotent with an <code>Idempotency-Key</code> header stored server-side.</li><li><b>Documentation</b>: springdoc-openapi generates an OpenAPI spec and Swagger UI from your controllers; or go API-first and generate code from the spec.</li><li>Also: consistent naming, ETags for caching/concurrency (<code>If-Match</code>), rate limiting, and CORS configured explicitly.</li></ul>`,
                    c: `public record PageResponse<T>(List<T> items, int page, int size, long totalItems, int totalPages) {
    static <T> PageResponse<T> from(Page<T> p) {
        return new PageResponse<>(p.getContent(), p.getNumber(), p.getSize(), p.getTotalElements(), p.getTotalPages());
    }
}

@GetMapping("/api/v1/products")
public PageResponse<ProductResponse> list(
        @RequestParam(required = false) String category,
        @PageableDefault(size = 20, sort = "name") Pageable pageable) {
    Pageable safe = PageRequest.of(pageable.getPageNumber(), Math.min(pageable.getPageSize(), 100), pageable.getSort());
    return PageResponse.from(products.search(category, safe));
}

// Cursor (keyset) pagination for an infinite feed
@GetMapping("/api/v1/feed")
public List<PostResponse> feed(@RequestParam(required = false) Long afterId,
                               @RequestParam(defaultValue = "20") int limit) {
    return posts.findNextPage(afterId == null ? Long.MAX_VALUE : afterId, Math.min(limit, 100));
}

# pom.xml: org.springdoc:springdoc-openapi-starter-webmvc-ui
# -> OpenAPI JSON at /v3/api-docs and Swagger UI at /swagger-ui.html`,
                    k: "Make <code>POST /api/v1/payments</code> idempotent: clients send an <code>Idempotency-Key</code> header; a repeated request with the same key must return the original response without charging twice. Sketch the controller, the storage, and how you handle two identical requests arriving at the same time.",
                    s: `@PostMapping("/api/v1/payments")
public ResponseEntity<PaymentResponse> pay(@RequestHeader("Idempotency-Key") String key,
                                           @Valid @RequestBody PaymentRequest request) {
    return ResponseEntity.ok(payments.payOnce(key, request));
}

@Service
class PaymentService {
    private final IdempotencyRepository idempotency;   // table: key (PK), request_hash, status, response_json, created_at
    private final PaymentGateway gateway;

    @Transactional
    public PaymentResponse payOnce(String key, PaymentRequest request) {
        String hash = sha256(request);
        // INSERT ... ON CONFLICT DO NOTHING: the primary key makes concurrent duplicates race-safe.
        boolean firstTime = idempotency.tryInsert(key, hash, "IN_PROGRESS");
        if (!firstTime) {
            IdempotencyRecord existing = idempotency.findForUpdate(key);   // waits for the other tx
            if (!existing.requestHash().equals(hash)) throw new IdempotencyKeyReusedException(key);  // 422
            if (existing.status().equals("IN_PROGRESS")) throw new RequestInProgressException(key);   // 409, retry later
            return existing.response();                                    // replay the stored result
        }
        PaymentResponse response = gateway.charge(request, key);           // pass the key downstream too
        idempotency.complete(key, response);
        return response;
    }
}
// Expire keys after e.g. 24h with a scheduled cleanup. The downstream gateway should also receive
// the key so a retry after a crash between charge and complete doesn't double charge.`
                }
            ],
            iq: [
                ["B", `@Controller vs @RestController?`, `<p>@RestController is @Controller + @ResponseBody on every method: return values are written to the response body (JSON) instead of being resolved as view names.</p>`],
                ["B", `@PathVariable vs @RequestParam vs @RequestBody?`, `<p>@PathVariable reads a segment of the URL path (/orders/{id}); @RequestParam reads query string or form parameters (?status=PAID); @RequestBody deserializes the request body (JSON) into an object.</p>`],
                ["B", `Why use DTOs instead of returning JPA entities?`, `<p>To decouple the API contract from the database model, avoid lazy-loading exceptions and accidental N+1 queries during serialization, prevent leaking internal fields, and block mass-assignment of fields clients shouldn't set.</p>`],
                ["S", `How do you design consistent error handling for a large API?`, `<p>A single @RestControllerAdvice mapping domain exceptions to HTTP statuses, using RFC 9457 Problem Details everywhere (including framework errors), stable machine-readable error types/codes, field-level validation details, a correlation/trace id in every error, no internal details for 5xx, and documented error responses in OpenAPI. Keep a small exception hierarchy in the domain.</p>`],
                ["S", `How do you version and evolve a public REST API without breaking clients?`, `<p>Prefer additive, backward-compatible changes (new optional fields, new endpoints); clients must ignore unknown fields. For breaking changes publish a new version (URI or header), run both, announce deprecation with timelines and Deprecation/Sunset headers, monitor usage of old versions, and use contract tests (e.g. Spring Cloud Contract or Pact) to catch accidental breaks.</p>`],
                ["S", `How do you make POST endpoints safe to retry?`, `<p>Idempotency keys: the client sends a unique key; the server stores key + request hash + result atomically (unique constraint handles races), replays the stored response for duplicates, rejects the same key with a different payload, and passes the key to downstream payment providers. Combine with retries with backoff on the client and timeouts.</p>`],
                ["S", `Offset vs cursor pagination in Spring Data — trade-offs?`, `<p>Offset (Pageable/Page) is simple, supports jumping to page N and total counts, but deep pages get slow (the DB skips rows) and items shift when data changes; the count query is also costly — use Slice to skip it. Cursor/keyset (WHERE id &lt; :lastId ORDER BY id DESC LIMIT n, or Spring Data's ScrollPosition/Window API) is fast and stable for feeds and large tables but can't jump to arbitrary pages.</p>`],
                ["S", `What happens in Spring MVC between an HTTP request arriving and your controller method running?`, `<p>The servlet container (Tomcat) hands the request to the filter chain (including Spring Security's filters), then to DispatcherServlet, which finds the handler via HandlerMapping, runs HandlerInterceptors, resolves arguments with HandlerMethodArgumentResolvers and HttpMessageConverters (JSON → DTO) plus validation, invokes the method, converts the return value with message converters, and routes exceptions to HandlerExceptionResolvers (@ExceptionHandler/@ControllerAdvice).</p>`]
            ]
        },
        {
            id: "sb3", t: "Data Access with JPA", d: "Entities and repositories, transactions, and fixing JPA performance problems.", L: [
                {
                    id: "sbjpa", t: "Spring Data JPA basics", m: 30, b: `<ul><li><b>JPA</b> (implemented by Hibernate) maps <code>@Entity</code> classes to tables. The <b>persistence context</b> tracks loaded entities in a transaction: changes are flushed automatically at commit (<b>dirty checking</b>) — no explicit save needed for managed entities.</li><li><b>Spring Data repositories</b>: extend <code>JpaRepository&lt;Order, Long&gt;</code> and get CRUD, paging and sorting. Add <b>derived queries</b> (<code>findByStatusAndCreatedAtAfter</code>), <code>@Query</code> JPQL/native queries, and <b>projections</b> (interfaces or records) to fetch only needed columns.</li><li>Relationships: <code>@ManyToOne</code> (default EAGER — set it to LAZY), <code>@OneToMany(mappedBy = ...)</code> (LAZY). Keep both sides in sync with helper methods.</li><li>IDs: <code>IDENTITY</code> disables JDBC batch inserts in Hibernate; <code>SEQUENCE</code> with a pooled optimizer batches well (PostgreSQL).</li><li>Manage schema with <b>Flyway</b> or <b>Liquibase</b> migrations — not <code>ddl-auto=update</code> in production.</li><li>equals/hashCode on entities: use the business key or the id carefully (id is null before persist).</li></ul>`,
                    c: `@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Customer customer;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    @Enumerated(EnumType.STRING)
    private OrderStatus status = OrderStatus.PLACED;

    private Instant createdAt = Instant.now();

    @Version
    private long version;                       // optimistic locking

    public void addItem(OrderItem item) {       // keep both sides of the relation in sync
        items.add(item);
        item.setOrder(this);
    }
    // getters/setters omitted
}

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByStatusAndCreatedAtAfter(OrderStatus status, Instant since);

    @Query("select o from Order o where o.customer.id = :customerId order by o.createdAt desc")
    Page<Order> findRecentForCustomer(Long customerId, Pageable pageable);

    record OrderSummary(Long id, OrderStatus status, Instant createdAt) {}

    @Query("select new com.shop.OrderRepository$OrderSummary(o.id, o.status, o.createdAt) from Order o where o.status = :status")
    List<OrderSummary> summaries(OrderStatus status);          // DTO projection: only 3 columns

    @Modifying
    @Query("update Order o set o.status = 'CANCELLED' where o.status = 'PLACED' and o.createdAt < :cutoff")
    int cancelStale(Instant cutoff);
}`,
                    k: "Write a repository method (and any projection you need) that returns, for each customer, their <b>total spend on DELIVERED orders</b> in a date range, highest first, as <code>CustomerSpend(customerId, name, totalPaise)</code> — computed in the database, not in Java.",
                    s: `public record CustomerSpend(Long customerId, String name, Long totalPaise) {}

public interface OrderRepository extends JpaRepository<Order, Long> {

    @Query("""
        select new com.shop.CustomerSpend(c.id, c.name, sum(i.unitPricePaise * i.quantity))
        from Order o
        join o.customer c
        join o.items i
        where o.status = com.shop.OrderStatus.DELIVERED
          and o.createdAt >= :from and o.createdAt < :to
        group by c.id, c.name
        order by sum(i.unitPricePaise * i.quantity) desc
        """)
    List<CustomerSpend> spendByCustomer(Instant from, Instant to);
}
// One aggregate SQL query; the database does the work and only the summary rows are transferred.`
                },
                {
                    id: "sbtx", t: "Transactions", m: 30, b: `<ul><li><code>@Transactional</code> on a service method: Spring wraps the bean in a <b>proxy</b> that begins a transaction before the call and commits (or rolls back) after.</li><li><b>Proxy pitfalls</b>: calling a <code>@Transactional</code> method from another method <b>in the same class</b> (self-invocation) bypasses the proxy — no transaction. Private methods aren't intercepted either. Move the method to another bean.</li><li><b>Rollback rules</b>: by default rolls back on unchecked exceptions (<code>RuntimeException</code>, <code>Error</code>) — <b>not</b> on checked exceptions unless you set <code>rollbackFor</code>. Catching an exception inside the method and not rethrowing means the transaction commits.</li><li><b>Propagation</b>: <code>REQUIRED</code> (default: join or create), <code>REQUIRES_NEW</code> (suspend and start a new one — e.g. audit logs that must persist even if the outer fails), <code>NESTED</code> (savepoint), <code>MANDATORY</code>, <code>SUPPORTS</code>, <code>NOT_SUPPORTED</code>, <code>NEVER</code>.</li><li><code>readOnly = true</code> for queries (lets Hibernate skip dirty checking; may route to replicas). <code>isolation</code> and <code>timeout</code> attributes.</li><li>Keep transactions short: no remote HTTP calls inside them. For "save then publish an event", use <code>@TransactionalEventListener(phase = AFTER_COMMIT)</code> or the outbox pattern.</li></ul>`,
                    c: `@Service
public class TransferService {
    private final AccountRepository accounts;
    private final AuditService audit;
    private final ApplicationEventPublisher events;

    public TransferService(AccountRepository accounts, AuditService audit, ApplicationEventPublisher events) {
        this.accounts = accounts; this.audit = audit; this.events = events;
    }

    @Transactional                                       // REQUIRED, rollback on RuntimeException
    public void transfer(long fromId, long toId, long amount) {
        Account from = accounts.findById(fromId).orElseThrow();
        Account to = accounts.findById(toId).orElseThrow();
        audit.record("transfer attempt " + fromId + " -> " + toId);   // REQUIRES_NEW: survives rollback
        from.withdraw(amount);                           // throws InsufficientFundsException (unchecked) -> rollback
        to.deposit(amount);                              // dirty checking: no save() needed
        events.publishEvent(new TransferCompleted(fromId, toId, amount));
    }

    @Transactional(readOnly = true)
    public long balance(long id) { return accounts.findById(id).orElseThrow().getBalance(); }
}

@Service
class AuditService {
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void record(String message) { /* insert audit row in its own transaction */ }
}

@Component
class TransferNotifications {
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)   // only if the transfer committed
    void onCompleted(TransferCompleted event) { /* send email / publish to Kafka */ }
}`,
                    k: "This code never rolls back when <code>chargeCard</code> fails, and the transaction doesn't seem to start at all. Find both bugs and fix them: <code>@Service class OrderService { public void placeOrder(Order o) { saveAndCharge(o); } @Transactional void saveAndCharge(Order o) { repo.save(o); try { payments.chargeCard(o); } catch (PaymentException e) { log.warn(\"payment failed\", e); } } }</code> (<code>PaymentException</code> is a checked exception.)",
                    s: `// Bug 1: self-invocation. placeOrder() calls saveAndCharge() on "this", bypassing the Spring proxy,
//        so @Transactional is ignored (and saveAndCharge isn't public on top of that).
// Bug 2: the exception is caught and swallowed, so even with a transaction it would commit;
//        and PaymentException is checked, which doesn't trigger rollback by default.

@Service
class OrderService {
    private final OrderRepository repo;
    private final PaymentClient payments;

    OrderService(OrderRepository repo, PaymentClient payments) {
        this.repo = repo;
        this.payments = payments;
    }

    @Transactional(rollbackFor = PaymentException.class)   // called from outside -> goes through the proxy
    public void placeOrder(Order o) throws PaymentException {
        repo.save(o);
        payments.chargeCard(o);                             // let it propagate -> rollback
    }
}

// Better still: don't hold a DB transaction open during a remote payment call. Save the order as
// PENDING_PAYMENT in one transaction, call the gateway (with an idempotency key), then mark it
// PAID or PAYMENT_FAILED in a second transaction.`
                },
                {
                    id: "sbnplus", t: "JPA performance: N+1, fetching & caching", m: 30, b: `<ul><li><b>N+1 problem</b>: loading 100 orders (1 query) then touching <code>order.getItems()</code> for each triggers 100 more queries. Detect it by logging SQL / counting statements in tests (Hibernate statistics).</li><li>Fixes: <b>fetch join</b> (<code>join fetch o.items</code>), <code>@EntityGraph(attributePaths = "items")</code>, batch fetching (<code>hibernate.default_batch_fetch_size=50</code> → loads collections with IN queries), or DTO projections that fetch exactly what's needed.</li><li>Don't make associations EAGER to "fix" lazy errors — it causes N+1 everywhere. <code>@ManyToOne</code>/<code>@OneToOne</code> are EAGER by default: change them to LAZY.</li><li>Fetch-joining a collection <b>and</b> paginating makes Hibernate paginate in memory (warning HHH90003004) — page the ids first, then fetch.</li><li>Set <code>spring.jpa.open-in-view=false</code> so lazy loading can't silently run queries during JSON serialization.</li><li>Bulk work: JDBC batching (<code>hibernate.jdbc.batch_size</code>, <code>order_inserts</code>), <code>@Modifying</code> bulk updates, or plain JDBC/jOOQ for reporting queries.</li><li>Caching: second-level cache for read-mostly reference data; Spring <code>@Cacheable</code> at the service level; connection pool (HikariCP) sized to the database, not to threads.</li></ul>`,
                    c: `public interface OrderRepository extends JpaRepository<Order, Long> {

    // N+1: items are loaded lazily per order when accessed
    List<Order> findByStatus(OrderStatus status);

    // Fix 1: fetch join (distinct avoids duplicate parents in older Hibernate versions)
    @Query("select distinct o from Order o join fetch o.items where o.status = :status")
    List<Order> findWithItemsByStatus(OrderStatus status);

    // Fix 2: entity graph on a derived query
    @EntityGraph(attributePaths = {"items", "customer"})
    List<Order> findByCustomerId(Long customerId);

    // Paging + collections: page the ids, then fetch the graph for just those ids
    @Query("select o.id from Order o where o.status = :status")
    Page<Long> findIdsByStatus(OrderStatus status, Pageable pageable);

    @EntityGraph(attributePaths = "items")
    List<Order> findByIdIn(Collection<Long> ids);
}

# application.yml
spring:
  jpa:
    open-in-view: false
    properties:
      hibernate:
        default_batch_fetch_size: 50
        jdbc.batch_size: 50
        order_inserts: true
        generate_statistics: false      # turn on in tests to assert query counts
logging.level.org.hibernate.SQL: debug  # see every SQL statement while developing`,
                    k: "An endpoint lists 20 orders per page with each order's customer name and item count, and it runs 41 queries per request. Explain where the 41 come from and rewrite the query so it runs in one or two queries without loading entities you don't need.",
                    s: `// 41 = 1 query for the page of orders
//     + 20 queries for each order's customer (lazy @ManyToOne touched in the mapper)
//     + 20 queries for each order's items collection (to count them)
// (+ maybe 1 count query for the Page)

public record OrderRow(Long id, Instant createdAt, String customerName, long itemCount) {}

public interface OrderRepository extends JpaRepository<Order, Long> {
    @Query(value = """
            select new com.shop.OrderRow(o.id, o.createdAt, c.name, count(i))
            from Order o
            join o.customer c
            left join o.items i
            group by o.id, o.createdAt, c.name
            order by o.createdAt desc
            """,
           countQuery = "select count(o) from Order o")
    Page<OrderRow> findOrderRows(Pageable pageable);
}
// Result: one data query + one count query, only 4 columns, no entities in the persistence context.
// Use Slice<OrderRow> instead of Page to drop the count query when the UI only needs "next page".`
                }
            ],
            iq: [
                ["B", `What is the difference between JPA, Hibernate and Spring Data JPA?`, `<p>JPA is the specification (annotations, EntityManager API). Hibernate is the most common implementation. Spring Data JPA builds on JPA to generate repository implementations (CRUD, derived queries, paging) so you write interfaces instead of DAO code.</p>`],
                ["B", `What does @Transactional do?`, `<p>It makes Spring run the method inside a database transaction via a proxy: begin before, commit after a normal return, roll back on runtime exceptions (by default), with configurable propagation, isolation, timeout and read-only settings.</p>`],
                ["B", `Lazy vs eager loading?`, `<p>Lazy loading fetches an association only when it's accessed (via a proxy); eager loading fetches it immediately with the parent. Prefer lazy everywhere and fetch what each use case needs explicitly with fetch joins, entity graphs or projections.</p>`],
                ["S", `Why doesn't @Transactional work when called from the same class, and how do you fix it?`, `<p>Spring applies transactions through a proxy around the bean. A call from one method to another inside the same object uses <code>this</code>, not the proxy, so no interceptor runs. Fixes: move the transactional method to another bean, restructure so the public entry point is transactional, use TransactionTemplate programmatically, or (rarely) AspectJ weaving.</p>`],
                ["S", `Explain transaction propagation REQUIRED vs REQUIRES_NEW vs NESTED with use cases.`, `<p>REQUIRED joins the current transaction or starts one — the default for business operations. REQUIRES_NEW suspends the current transaction and runs in a new, independent one that commits on its own — audit/outbox logging that must survive an outer rollback (but it uses a second connection; beware pool exhaustion and deadlocks). NESTED uses a savepoint within the same transaction so the inner part can roll back alone — supported with JDBC (DataSourceTransactionManager), limited with JPA.</p>`],
                ["S", `What is the N+1 problem and how do you detect and fix it?`, `<p>Loading N parents with one query, then lazily loading each parent's association with one query each. Detect with SQL logging, Hibernate statistics, query-count assertions in tests, or APM traces. Fix with fetch joins, @EntityGraph, batch fetching (default_batch_fetch_size), DTO projections, and turning off open-in-view so it can't hide in serialization.</p>`],
                ["S", `What is the persistence context and how does dirty checking work?`, `<p>A first-level cache of managed entities per EntityManager/transaction, guaranteeing one instance per row. Hibernate snapshots entity state when loaded; at flush (before queries that need it, and at commit) it compares current state to the snapshot and issues UPDATEs for changed entities. Large transactions with many entities make flushes slow and memory-heavy — use read-only transactions, projections, batching and clear() for bulk work.</p>`],
                ["S", `How do you handle concurrent updates to the same entity in JPA?`, `<p>Optimistic locking with a @Version column: updates include <code>WHERE version = ?</code>; a stale update throws OptimisticLockException, which you turn into a 409 or retry. For hot rows with heavy contention, pessimistic locking (<code>@Lock(PESSIMISTIC_WRITE)</code> → SELECT … FOR UPDATE) with short transactions and lock timeouts, or atomic UPDATE statements for counters.</p>`],
                ["S", `Why should spring.jpa.open-in-view be false in production APIs?`, `<p>Open Session in View keeps the persistence context (and a DB connection) open for the whole HTTP request, including view rendering/JSON serialization. Lazy loading then silently runs extra queries outside the service layer (hidden N+1), and connections are held longer, hurting pool throughput. Turning it off forces explicit fetching in the service/transaction boundary.</p>`]
            ]
        },
        {
            id: "sb4", t: "Security", d: "The Spring Security filter chain, authentication, JWT resource servers and method security.", L: [
                {
                    id: "sbsec", t: "Spring Security architecture", m: 30, b: `<ul><li>Spring Security is a chain of <b>servlet filters</b> in front of your controllers (<code>SecurityFilterChain</code>). Each request passes through filters for CORS, CSRF, authentication (basic, form login, bearer token), exception translation and authorization.</li><li><b>Authentication</b> answers "who are you?" — the result is an <code>Authentication</code> in the <code>SecurityContextHolder</code> (thread-local). <b>Authorization</b> answers "may you do this?" — URL rules and method security.</li><li>Configure by declaring a <code>SecurityFilterChain</code> bean with the lambda DSL (the old <code>WebSecurityConfigurerAdapter</code> was removed).</li><li>Passwords: store only hashes with a slow, salted algorithm — use <code>PasswordEncoderFactories.createDelegatingPasswordEncoder()</code> (bcrypt by default, upgradeable).</li><li><b>CSRF</b> protection matters for browser sessions with cookies; stateless APIs using bearer tokens usually disable it.</li><li>Return 401 (not authenticated) vs 403 (authenticated but not allowed) correctly; never reveal whether a username exists.</li></ul>`,
                    c: `@Configuration
@EnableWebSecurity
@EnableMethodSecurity                                  // enables @PreAuthorize
public class SecurityConfig {

    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())                              // stateless token API
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .cors(Customizer.withDefaults())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/actuator/health/**", "/api/v1/public/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/products/**").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()))   // validate bearer JWTs
            .build();
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();      // {bcrypt}... hashes
    }
}`,
                    k: "Your app has two kinds of clients: a server-rendered admin UI at <code>/admin/**</code> (form login, sessions, CSRF on) and a JSON API at <code>/api/**</code> (JWT bearer tokens, stateless). Configure <b>two</b> <code>SecurityFilterChain</code> beans that apply to each path.",
                    s: `@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    @Order(1)
    SecurityFilterChain apiChain(HttpSecurity http) throws Exception {
        return http
            .securityMatcher("/api/**")                          // this chain only handles /api/**
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
            .build();
    }

    @Bean
    @Order(2)
    SecurityFilterChain adminChain(HttpSecurity http) throws Exception {
        return http
            .securityMatcher("/admin/**", "/login", "/logout")
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/login").permitAll()
                .anyRequest().hasRole("ADMIN"))
            .formLogin(form -> form.loginPage("/login").defaultSuccessUrl("/admin", true))
            .logout(Customizer.withDefaults())                   // CSRF stays enabled (default)
            .build();
    }
}`
                },
                {
                    id: "sbjwt", t: "JWT, OAuth2 & method security", m: 30, b: `<ul><li><b>OAuth2 / OpenID Connect</b>: an authorization server (Keycloak, Auth0, Okta, Cognito, Spring Authorization Server) issues tokens; your API is a <b>resource server</b> that validates them.</li><li>A <b>JWT</b> is a signed (not encrypted) token: header.payload.signature. The resource server verifies the signature with the issuer's public keys (JWKS), and checks expiry, issuer and audience. Set <code>spring.security.oauth2.resourceserver.jwt.issuer-uri</code>.</li><li>Scopes in the token become authorities prefixed <code>SCOPE_</code>; map custom role claims with a <code>JwtAuthenticationConverter</code>.</li><li><b>Method security</b>: <code>@PreAuthorize("hasAuthority('SCOPE_orders:write')")</code>, or check ownership: <code>@PreAuthorize("#customerId == authentication.name")</code>.</li><li>Keep access tokens short-lived; use refresh tokens and revocation at the authorization server. Don't put sensitive data in JWT payloads. For browser SPAs prefer the backend-for-frontend pattern with HTTP-only cookies.</li><li>Service-to-service: client-credentials flow (OAuth2 client support in Spring) or mTLS.</li></ul>`,
                    c: `# application.yml
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://auth.shop.example/realms/shop     # JWKS discovered from the issuer

// Map a "roles" claim to ROLE_ authorities (in addition to scopes)
@Bean
JwtAuthenticationConverter jwtAuthenticationConverter() {
    JwtGrantedAuthoritiesConverter scopes = new JwtGrantedAuthoritiesConverter();
    JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
    converter.setJwtGrantedAuthoritiesConverter(jwt -> {
        Collection<GrantedAuthority> authorities = new ArrayList<>(scopes.convert(jwt));
        List<String> roles = jwt.getClaimAsStringList("roles");
        if (roles != null) roles.forEach(r -> authorities.add(new SimpleGrantedAuthority("ROLE_" + r)));
        return authorities;
    });
    return converter;
}

@RestController
@RequestMapping("/api/v1/customers/{customerId}/orders")
class CustomerOrderController {

    @GetMapping
    @PreAuthorize("hasRole('SUPPORT') or #customerId == authentication.name")   // owners or support staff
    List<OrderResponse> list(@PathVariable String customerId) { /* ... */ return List.of(); }

    @PostMapping
    @PreAuthorize("hasAuthority('SCOPE_orders:write')")
    OrderResponse create(@PathVariable String customerId, @AuthenticationPrincipal Jwt jwt,
                         @Valid @RequestBody CreateOrderRequest request) {
        String userId = jwt.getSubject();                 // the authenticated user's id
        /* ... */ return null;
    }
}`,
                    k: "Write a <code>@WebMvcTest</code> test for <code>CustomerOrderController</code> proving that (1) a request without a token gets 401, (2) a user can read their own orders, and (3) a user gets 403 for someone else's orders. Use Spring Security's test support for JWTs.",
                    s: `@WebMvcTest(CustomerOrderController.class)
@Import(SecurityConfig.class)
class CustomerOrderControllerTest {

    @Autowired MockMvc mvc;
    @MockitoBean JwtDecoder jwtDecoder;              // not called: jwt() post-processor builds the token

    @Test
    void anonymousGets401() throws Exception {
        mvc.perform(get("/api/v1/customers/c-1/orders"))
           .andExpect(status().isUnauthorized());
    }

    @Test
    void ownerCanReadOwnOrders() throws Exception {
        mvc.perform(get("/api/v1/customers/c-1/orders").with(jwt().jwt(j -> j.subject("c-1"))))
           .andExpect(status().isOk());
    }

    @Test
    void otherUserGets403() throws Exception {
        mvc.perform(get("/api/v1/customers/c-1/orders").with(jwt().jwt(j -> j.subject("c-2"))))
           .andExpect(status().isForbidden());
    }
}
// static imports: SecurityMockMvcRequestPostProcessors.jwt, MockMvcRequestBuilders.get,
// MockMvcResultMatchers.status. (@MockitoBean replaces the older @MockBean from Boot 3.4 on.)`
                }
            ],
            iq: [
                ["B", `Authentication vs authorization?`, `<p>Authentication verifies identity (who you are — password, token, certificate). Authorization decides what an authenticated identity may access (roles, scopes, ownership rules).</p>`],
                ["B", `What is a JWT?`, `<p>A JSON Web Token: a compact, signed token with a header, a payload of claims (subject, expiry, scopes…) and a signature. Anyone can read the payload; the signature proves it wasn't tampered with and who issued it.</p>`],
                ["S", `Explain the Spring Security filter chain and how a request is authorized.`, `<p>DelegatingFilterProxy hands requests to FilterChainProxy, which selects the first SecurityFilterChain whose matcher fits. Filters run in order: security context loading, CORS, CSRF, authentication filters (e.g. BearerTokenAuthenticationFilter validates the JWT and stores an Authentication in the SecurityContext), ExceptionTranslationFilter (turns security exceptions into 401/403), and AuthorizationFilter (checks URL rules). Method security then applies @PreAuthorize via AOP proxies.</p>`],
                ["S", `JWTs can't be revoked — how do you handle logout and compromised tokens?`, `<p>Keep access tokens short-lived (minutes) and use refresh tokens that the authorization server can revoke; rotate refresh tokens. For immediate revocation: a deny-list of token ids (jti) in a fast cache checked by the resource server, token introspection for high-risk operations, or session-bound tokens. Also rotate signing keys and validate issuer/audience strictly.</p>`],
                ["S", `When is CSRF protection needed, and why do stateless APIs often disable it?`, `<p>CSRF abuses the browser automatically attaching cookies to cross-site requests. If authentication relies on cookies (sessions), keep CSRF protection on. APIs authenticated by bearer tokens in the Authorization header aren't sent automatically by browsers, so CSRF isn't applicable — but if you store tokens in cookies, you need CSRF protection again (or SameSite cookies plus tokens).</p>`],
                ["S", `How would you secure service-to-service calls in a microservice system?`, `<p>Authenticate every call: OAuth2 client-credentials tokens with narrow scopes per service (Spring's OAuth2 client handles fetching/caching), or mTLS via a service mesh; propagate the end-user's identity when needed (token exchange). Enforce authorization in each service (zero trust), restrict network paths, rotate credentials automatically, and audit.</p>`],
                ["S", `How do you implement "users can only see their own orders" correctly?`, `<p>Enforce it on the server for every access path: derive the user id from the authenticated principal (never from a request parameter alone), scope queries by owner (<code>findByIdAndCustomerId</code>), use @PreAuthorize/@PostAuthorize or a policy service for complex rules, return 404 rather than 403 where existence shouldn't be revealed, and add tests for horizontal privilege escalation (IDOR).</p>`]
            ]
        },
        {
            id: "sb5", t: "Production & Microservices", d: "Testing, observability, async and messaging, resilience patterns and deployment.", L: [
                {
                    id: "sbtest", t: "Testing Spring Boot apps", m: 30, b: `<ul><li><b>Unit tests</b> without Spring: construct services with mocks — fastest, most of your tests.</li><li><b>Slice tests</b> load part of the context: <code>@WebMvcTest</code> (controllers + MockMvc, services mocked with <code>@MockitoBean</code>), <code>@DataJpaTest</code> (repositories + JPA), <code>@JsonTest</code>, <code>@RestClientTest</code>.</li><li><b>Integration tests</b>: <code>@SpringBootTest</code> with real infrastructure through <b>Testcontainers</b> — PostgreSQL, Kafka, Redis in Docker. <code>@ServiceConnection</code> wires the container's URL into Boot automatically (Boot 3.1+).</li><li>Context caching: tests with the same configuration reuse the application context — avoid needless <code>@MockitoBean</code>/<code>@DirtiesContext</code> variations that force new contexts.</li><li>Contract tests (Spring Cloud Contract, Pact) verify API compatibility between services.</li><li>Testcontainers can also run your app locally (<code>TestShopApplication</code> with <code>SpringApplication.from(...)</code>).</li></ul>`,
                    c: `// Controller slice: fast, no database
@WebMvcTest(OrderController.class)
class OrderControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean OrderService orders;

    @Test
    void returns404WhenOrderMissing() throws Exception {
        when(orders.find("x")).thenThrow(new OrderNotFoundException("x"));
        mvc.perform(get("/api/v1/orders/x"))
           .andExpect(status().isNotFound())
           .andExpect(jsonPath("$.title").value("Order not found"));
    }
}

// Full integration test with a real PostgreSQL in Docker
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class OrderFlowIT {

    @Container
    @ServiceConnection                       // sets spring.datasource.* from the container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired TestRestTemplate http;
    @Autowired OrderRepository repository;

    @Test
    void createsAndFetchesAnOrder() {
        var request = new CreateOrderRequest("c-1", List.of(new CreateOrderRequest.Item("SKU-00001", 2)));
        ResponseEntity<OrderResponse> created = http.postForEntity("/api/v1/orders", request, OrderResponse.class);

        assertThat(created.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        assertThat(repository.findById(Long.valueOf(created.getBody().id()))).isPresent();
    }
}`,
                    k: "Write a <code>@DataJpaTest</code> for <code>OrderRepository.findByStatusAndCreatedAtAfter</code> that runs against a real PostgreSQL container (not the default embedded database) and checks that only matching orders are returned.",
                    s: `@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)   // don't swap in H2
@Testcontainers
class OrderRepositoryTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired OrderRepository orders;
    @Autowired TestEntityManager em;

    @Test
    void findsOnlyRecentOrdersWithStatus() {
        Customer c = em.persist(new Customer("Asha"));
        Instant now = Instant.parse("2025-06-01T00:00:00Z");
        em.persist(order(c, OrderStatus.PAID, now.minus(Duration.ofDays(1))));      // match
        em.persist(order(c, OrderStatus.PAID, now.minus(Duration.ofDays(40))));     // too old
        em.persist(order(c, OrderStatus.CANCELLED, now.minus(Duration.ofDays(1)))); // wrong status
        em.flush();
        em.clear();

        List<Order> result = orders.findByStatusAndCreatedAtAfter(OrderStatus.PAID, now.minus(Duration.ofDays(30)));

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getStatus()).isEqualTo(OrderStatus.PAID);
    }

    private Order order(Customer c, OrderStatus status, Instant createdAt) {
        Order o = new Order(c);
        o.setStatus(status);
        o.setCreatedAt(createdAt);
        return o;
    }
}`
                },
                {
                    id: "sbobs", t: "Observability: Actuator, Micrometer & logging", m: 25, b: `<ul><li><b>Actuator</b> adds operational endpoints: <code>/actuator/health</code> (with Kubernetes <b>liveness</b> and <b>readiness</b> groups), <code>/info</code>, <code>/metrics</code>, <code>/prometheus</code>, <code>/loggers</code> (change log levels at runtime). Expose only what you need, and secure the rest.</li><li><b>Micrometer</b> is the metrics facade (like SLF4J for metrics): JVM, HTTP server/client, datasource pool and cache metrics come built in; add business metrics with <code>Counter</code>, <code>Timer</code>, <code>Gauge</code>. Export to Prometheus, Datadog, etc.</li><li><b>Tracing</b>: Micrometer Tracing with an OpenTelemetry bridge propagates trace ids across services (HTTP headers, Kafka) and puts them into logs.</li><li><b>Logging</b>: structured JSON logs (Boot 3.4+: <code>logging.structured.format.console=ecs</code> or <code>logstash</code>), include trace ids, never log secrets or full PII.</li><li>Alert on symptoms users feel (error rate, latency SLOs) — the RED method (Rate, Errors, Duration) per endpoint, and USE (Utilization, Saturation, Errors) for resources like pools.</li></ul>`,
                    c: `# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health, info, prometheus, metrics
  endpoint:
    health:
      probes:
        enabled: true                # /actuator/health/liveness and /readiness
      show-details: when-authorized
  tracing:
    sampling:
      probability: 0.1               # sample 10% of traces
logging:
  structured:
    format:
      console: ecs

// Business metrics with Micrometer
@Service
class CheckoutMetrics {
    private final Counter ordersPlaced;
    private final Timer paymentTimer;

    CheckoutMetrics(MeterRegistry registry) {
        this.ordersPlaced = Counter.builder("shop.orders.placed").description("Orders placed").register(registry);
        this.paymentTimer = Timer.builder("shop.payment.duration").publishPercentiles(0.5, 0.95, 0.99).register(registry);
    }

    void orderPlaced() { ordersPlaced.increment(); }
    <T> T timePayment(Supplier<T> call) { return paymentTimer.record(call); }
}

// Custom health indicator: readiness fails if the payment provider is unreachable
@Component
class PaymentProviderHealth implements HealthIndicator {
    public Health health() {
        boolean up = pingProvider();
        return up ? Health.up().build() : Health.down().withDetail("provider", "unreachable").build();
    }
    private boolean pingProvider() { return true; }
}`,
                    k: "Your API's p99 latency doubled after a release but averages look fine. List what you'd check, in order, using Actuator/Micrometer metrics, traces and logs, and name the specific metrics you'd look at.",
                    s: `1. Confirm and scope it: http.server.requests timer by uri/method/status/outcome -> which endpoints'
   p99 changed (percentile histograms), and since which deploy/instance.
2. Saturation: hikaricp.connections.pending / .active / .acquire (pool exhaustion),
   executor/Tomcat thread metrics (tomcat.threads.busy, or virtual-thread pinning events in JFR),
   jvm.gc.pause (GC pauses show up exactly as p99 spikes), CPU (process.cpu.usage).
3. Dependencies: http.client.requests timers per downstream host, cache hit ratios
   (cache.gets{result=miss}), Kafka producer latency.
4. Traces: pick slow traces (p99 exemplars) and see which span grew — a new N+1 query,
   a synchronous call added in the release, lock waits, retries with backoff.
5. Logs filtered by those trace ids for errors/timeouts/retries.
6. Diff the release: config changes (pool sizes, timeouts), new queries (check plans),
   dependency upgrades. Roll back if users are hurting; then fix and add an alert on the p99 SLO.`
                },
                {
                    id: "sbasync", t: "Async, scheduling, caching & messaging", m: 30, b: `<ul><li><code>@Async</code> (with <code>@EnableAsync</code>) runs a method on an executor and can return <code>CompletableFuture</code>. Same proxy rules as transactions: no self-invocation. Configure a bounded executor (or virtual threads) — and remember the security context and transaction don't carry over automatically.</li><li><code>@Scheduled(cron = ...)</code> with <code>@EnableScheduling</code>: in a cluster every instance runs it — use ShedLock or a single scheduler service to run jobs once.</li><li><b>Caching</b>: <code>@EnableCaching</code> + <code>@Cacheable("products")</code>, <code>@CacheEvict</code>, <code>@CachePut</code>; Caffeine for in-process caching, Redis for shared caching. Decide TTLs and invalidation; beware cache stampedes and caching nulls.</li><li><b>Messaging with Kafka</b> (spring-kafka): <code>KafkaTemplate.send(topic, key, value)</code>, <code>@KafkaListener</code>. Messages are delivered <b>at least once</b> → consumers must be <b>idempotent</b>. Use keys for ordering per entity, retry topics/dead-letter topics for poison messages.</li><li><b>Transactional outbox</b>: write the event into an outbox table in the same DB transaction as the business change; a relay (polling or CDC with Debezium) publishes it — no lost or phantom events.</li></ul>`,
                    c: `@Configuration
@EnableAsync
@EnableScheduling
@EnableCaching
class AsyncConfig { }

@Service
class ReportService {
    @Async
    public CompletableFuture<Report> build(long customerId) {
        return CompletableFuture.completedFuture(heavyReport(customerId));
    }

    @Scheduled(cron = "0 0 2 * * *", zone = "Asia/Kolkata")     // 2 a.m. daily (use ShedLock in a cluster)
    public void nightlyCleanup() { /* ... */ }

    private Report heavyReport(long id) { return new Report(); }
}

@Service
class ProductCatalog {
    @Cacheable(cacheNames = "products", key = "#sku")
    public ProductResponse bySku(String sku) { return loadFromDb(sku); }

    @CacheEvict(cacheNames = "products", key = "#sku")
    public void updatePrice(String sku, long pricePaise) { /* update db */ }

    private ProductResponse loadFromDb(String sku) { return null; }
}

@Component
class OrderEventsListener {
    private final ProcessedEventRepository processed;
    OrderEventsListener(ProcessedEventRepository processed) { this.processed = processed; }

    @KafkaListener(topics = "orders", groupId = "shipping")
    @Transactional
    public void onOrderPaid(OrderPaidEvent event) {
        if (!processed.markProcessed(event.eventId())) return;     // idempotent: skip duplicates
        /* create shipment */
    }
}`,
                    k: "When an order is placed, the order must be saved in PostgreSQL <b>and</b> an <code>OrderPlaced</code> event must reach Kafka — never one without the other, even if the app crashes in between. Design it with the transactional outbox pattern: show the entity/table, the service code, and the publisher.",
                    s: `// 1. Outbox table, written in the same transaction as the order
@Entity
@Table(name = "outbox")
class OutboxEvent {
    @Id UUID id = UUID.randomUUID();
    String aggregateType;            // "order"
    String aggregateId;              // used as the Kafka key -> per-order ordering
    String type;                     // "OrderPlaced"
    @Column(columnDefinition = "jsonb") String payload;
    Instant createdAt = Instant.now();
    Instant publishedAt;             // null until relayed
}

// 2. Business change + event in ONE local transaction
@Service
class OrderService {
    @Transactional
    public Order place(CreateOrderRequest request) {
        Order order = orders.save(Order.from(request));
        outbox.save(OutboxEvent.of("order", order.getId().toString(), "OrderPlaced", json(order)));
        return order;                                     // both rows commit, or neither does
    }
}

// 3a. Relay by polling (simple): publish unsent events, mark them sent
@Component
class OutboxRelay {
    @Scheduled(fixedDelay = 500)
    @Transactional
    public void relay() {
        for (OutboxEvent e : outbox.findTop100ByPublishedAtIsNullOrderByCreatedAt()) {  // use SKIP LOCKED for many instances
            kafka.send("orders", e.aggregateId, e.payload).join();   // wait for the broker ack
            e.publishedAt = Instant.now();
        }
    }
}
// 3b. Or CDC: Debezium reads the outbox table from the WAL and publishes to Kafka (no polling).
// Delivery is at-least-once (crash after send, before marking) -> consumers dedupe by event id.`
                },
                {
                    id: "sbmicro", t: "Microservice patterns & resilience", m: 30, b: `<ul><li>Start with a <b>modular monolith</b>; split services along business boundaries (bounded contexts) when teams or scaling needs demand it. Each service owns its data — no shared database.</li><li><b>Calling other services</b>: <code>RestClient</code> (Boot 3.2+, synchronous, fluent), <code>WebClient</code> (reactive), or declarative <code>@HttpExchange</code> interfaces. Always set connect/read <b>timeouts</b>.</li><li><b>Resilience4j</b>: <code>@CircuitBreaker</code> (stop calling a failing dependency, fail fast, use a fallback), <code>@Retry</code> (with backoff, only idempotent calls), <code>@TimeLimiter</code>, <code>@Bulkhead</code> (cap concurrent calls per dependency), <code>@RateLimiter</code>.</li><li><b>Distributed transactions</b>: avoid two-phase commit; use <b>sagas</b> (a sequence of local transactions with compensating actions), orchestrated or choreographed via events, plus the outbox pattern.</li><li>Platform pieces: API gateway (Spring Cloud Gateway), service discovery (Kubernetes DNS or Eureka), centralized config, distributed tracing, and consumer-driven contract tests.</li><li>Design for failure: idempotency, graceful degradation, back-pressure, and cascading-failure prevention.</li></ul>`,
                    c: `# application.yml
resilience4j:
  circuitbreaker:
    instances:
      inventory:
        sliding-window-size: 20
        failure-rate-threshold: 50          # open after 50% failures in the window
        wait-duration-in-open-state: 30s
        permitted-number-of-calls-in-half-open-state: 3
  retry:
    instances:
      inventory:
        max-attempts: 3
        wait-duration: 200ms
        enable-exponential-backoff: true

@Configuration
class ClientsConfig {
    @Bean
    RestClient inventoryRestClient(RestClient.Builder builder) {
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofSeconds(1));
        factory.setReadTimeout(Duration.ofSeconds(2));
        return builder.baseUrl("http://inventory").requestFactory(factory).build();
    }
}

@Service
class InventoryClient {
    private final RestClient http;
    InventoryClient(RestClient inventoryRestClient) { this.http = inventoryRestClient; }

    @CircuitBreaker(name = "inventory", fallbackMethod = "assumeInStock")
    @Retry(name = "inventory")
    public StockResponse stock(String sku) {
        return http.get().uri("/api/v1/stock/{sku}", sku).retrieve().body(StockResponse.class);
    }

    private StockResponse assumeInStock(String sku, Throwable cause) {     // graceful degradation
        return new StockResponse(sku, true, "estimated");
    }
}`,
                    k: "Design an order-placement <b>saga</b> across Order, Payment and Inventory services (each with its own database): describe the happy path, the compensating actions when payment fails after stock was reserved, and how you'd guarantee each step runs exactly once in effect.",
                    s: `Orchestrated saga (an OrderSaga in the Order service drives it; state stored in a saga table):

Happy path
 1. Order service: create order PENDING (+ outbox event ReserveStock)          [local tx]
 2. Inventory: reserve stock for order id -> publishes StockReserved             [local tx + outbox]
 3. Order saga: on StockReserved -> send ChargePayment (amount, idempotency key = order id)
 4. Payment: charge -> publishes PaymentSucceeded
 5. Order saga: mark order CONFIRMED -> publish OrderConfirmed (shipping listens)

Payment fails after stock reserved
 4'. Payment publishes PaymentFailed
 5'. Order saga runs compensations in reverse: send ReleaseStock(order id) to Inventory,
     mark order CANCELLED (reason: payment failed), notify the customer.
 If stock reservation fails at step 2 -> cancel the order immediately (nothing to compensate).

Exactly-once *effect* on at-least-once messaging
 - Every state change + outgoing message in one local transaction via the transactional outbox.
 - Every consumer is idempotent: a processed-messages table keyed by message id (or natural keys
   like "reservation for order X" with unique constraints), so redelivered events are no-ops.
 - Payment calls carry the idempotency key to the provider.
 - Saga state machine rejects out-of-order/duplicate transitions; timeouts trigger compensation
   (e.g. no PaymentSucceeded in 15 min -> release stock).
 - Compensations themselves must be idempotent and retried until they succeed.`
                },
                {
                    id: "sbdeploy", t: "Deployment & performance", m: 25, b: `<ul><li><b>Container images</b>: <code>./mvnw spring-boot:build-image</code> (Cloud Native Buildpacks: layered, non-root, sensible JVM memory settings) or a multi-stage Dockerfile with extracted layers for better caching.</li><li><b>JVM in containers</b>: size memory with <code>-XX:MaxRAMPercentage</code>; set CPU/memory requests and limits; give the JVM time to warm up before readiness passes.</li><li><b>Kubernetes</b>: liveness and readiness probes from Actuator; <b>graceful shutdown</b> (<code>server.shutdown=graceful</code> + <code>spring.lifecycle.timeout-per-shutdown-phase</code>) so in-flight requests finish during rollouts.</li><li><b>Virtual threads</b> (Java 21+): <code>spring.threads.virtual.enabled=true</code> — high concurrency for blocking I/O with the same code. Then the DB pool, not threads, is the limit.</li><li><b>Startup time</b>: GraalVM native images (<code>./mvnw -Pnative native:compile</code>) start in milliseconds with low memory — at the cost of build time and reflection configuration; CDS/AOT cache and CRaC are JVM alternatives.</li><li><b>Performance basics</b>: HikariCP pool sized to the database (often small: 10–30), timeouts everywhere, response compression, HTTP caching, pagination, and load tests (Gatling/k6) before launch.</li></ul>`,
                    c: `# application.yml (production profile)
server:
  shutdown: graceful
  compression:
    enabled: true
spring:
  lifecycle:
    timeout-per-shutdown-phase: 30s
  threads:
    virtual:
      enabled: true
  datasource:
    hikari:
      maximum-pool-size: 20
      connection-timeout: 2000      # ms to wait for a connection before failing
management:
  endpoint:
    health:
      probes:
        enabled: true

# Dockerfile (multi-stage, layered)
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY . .
RUN ./mvnw -q -DskipTests package

FROM eclipse-temurin:21-jre
RUN useradd --system app
USER app
WORKDIR /app
COPY --from=build /app/target/shop.jar app.jar
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=70 -XX:+ExitOnOutOfMemoryError"
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

# Kubernetes probes (deployment.yaml excerpt)
#   readinessProbe: httpGet: { path: /actuator/health/readiness, port: 8080 }
#   livenessProbe:  httpGet: { path: /actuator/health/liveness,  port: 8080 }`,
                    k: "During every deployment, users see a burst of 502 errors for about 10 seconds. The app runs on Kubernetes behind an ingress. Explain the likely causes and the configuration changes (Spring and Kubernetes) that give zero-downtime rollouts.",
                    s: `Likely causes
 - Old pods are killed while still receiving traffic: the endpoint removal propagates to the
   ingress/kube-proxy slower than the pod shuts down, so in-flight and new requests hit a dying pod.
 - New pods are marked ready before the app (and JVM warm-up, DB pool, caches) can serve traffic.
 - No graceful shutdown: in-flight requests are cut off on SIGTERM.

Fixes
 Spring:
   server.shutdown=graceful
   spring.lifecycle.timeout-per-shutdown-phase=30s
   management.endpoint.health.probes.enabled=true   (readiness turns OUT_OF_SERVICE on shutdown)
 Kubernetes:
   readinessProbe -> /actuator/health/readiness (with initialDelay / startupProbe for slow starts)
   livenessProbe  -> /actuator/health/liveness (never depends on external systems)
   lifecycle.preStop: sleep 5-10s so endpoints are removed before shutdown begins
   terminationGracePeriodSeconds greater than preStop + shutdown timeout (e.g. 45s)
   RollingUpdate with maxUnavailable: 0, maxSurge: 1 and a PodDisruptionBudget
 Plus: warm-up (or wait for caches) before readiness, and connection draining on the ingress.`
                }
            ],
            iq: [
                ["B", `What is Spring Boot Actuator?`, `<p>A module that adds production-ready endpoints and features — health checks, metrics, info, environment, loggers, thread dumps — exposed over HTTP or JMX, integrated with Micrometer for metrics export.</p>`],
                ["B", `@SpringBootTest vs @WebMvcTest vs @DataJpaTest?`, `<p>@SpringBootTest loads the full application context (integration tests). @WebMvcTest loads only the web layer (controllers, advice, filters) with MockMvc. @DataJpaTest loads only JPA components and repositories, transactional and rolled back after each test.</p>`],
                ["B", `What is a circuit breaker?`, `<p>A resilience pattern that stops calling a dependency after failures exceed a threshold (open state), fails fast or uses a fallback, then lets a few trial calls through (half-open) to detect recovery before closing again.</p>`],
                ["S", `How do you guarantee a database change and a Kafka message are consistent?`, `<p>Don't do a dual write. Use the transactional outbox: store the event in an outbox table in the same local transaction as the business change, then publish it asynchronously (polling relay or CDC with Debezium), marking it sent after the broker acknowledges. Delivery becomes at-least-once, so consumers must be idempotent (deduplicate by event id).</p>`],
                ["S", `Explain the saga pattern and orchestration vs choreography.`, `<p>A saga is a sequence of local transactions across services where each step publishes an event/command and failures trigger compensating actions to undo previous steps. Orchestration: a central coordinator tells each service what to do — explicit flow, easier to monitor and change. Choreography: services react to each other's events — looser coupling but the flow is implicit and harder to follow as it grows. Both need idempotent steps, timeouts and compensations.</p>`],
                ["S", `How do retries, timeouts and circuit breakers interact, and what can go wrong?`, `<p>Timeouts bound each call; retries (with exponential backoff and jitter) handle transient faults on idempotent operations; the circuit breaker stops hammering a failing dependency. Misconfigurations: retries multiplying load (retry storms across layers), timeouts longer than the caller's own timeout, retrying non-idempotent calls, and retries wrapped outside the circuit breaker so it never opens. Set budgets end-to-end and put the breaker around retries carefully.</p>`],
                ["S", `When would you use virtual threads vs WebFlux in Spring Boot?`, `<p>Virtual threads (Boot 3.2+, Java 21) give high concurrency for blocking I/O with ordinary imperative code, blocking libraries (JDBC, RestClient) and easy debugging — the default choice for most new services. WebFlux/reactive fits streaming, back-pressure-heavy workloads and fully non-blocking stacks (R2DBC), but has a steeper learning curve and harder debugging. With virtual threads, limit downstream concurrency explicitly (pools, semaphores).</p>`],
                ["S", `How do you run a scheduled job exactly once across 5 instances?`, `<p>Use a distributed lock — ShedLock with a database/Redis lock table (lockAtMostFor guards against crashed holders) — or move scheduling to a single place (a Kubernetes CronJob, a dedicated scheduler service, or Quartz in clustered mode with JDBC store). Make the job idempotent anyway so a rare double run is harmless.</p>`],
                ["S", `How would you cut a Spring Boot service's startup time from 25 seconds?`, `<p>Measure first (startup actuator endpoint, ApplicationStartup with BufferingApplicationStartup, JFR). Typical wins: remove unused starters/auto-configurations, lazy initialization where safe, avoid heavy work in @PostConstruct, defer cache warm-up, fix slow DB/schema validation at startup, CDS/AOT cache class-data sharing, Spring AOT, and for serverless/scale-to-zero cases GraalVM native images or CRaC checkpoint/restore.</p>`]
            ]
        }
    ]
};
