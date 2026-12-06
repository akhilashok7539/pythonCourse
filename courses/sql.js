// "SQL Databases" course data, loaded by course.html?c=sql. Runs on SQLite in the browser (sql.js).
// SQL checks: the learner's last result set is compared with the solution's (s). If "ch" is set, that
// query is run on both databases after the code and its results are compared instead. ordered: true = row order matters.
(window.PYML_DATA = window.PYML_DATA || {}).sql = {
    runtime: "sql",
    hero: {
        h: "SQL from your first SELECT to senior-level database design",
        p: "Write real queries against a company database (employees, departments, customers, orders, products) right in your browser. Every challenge is checked automatically."
    },
    band: {h: "Runs on real SQLite", p: "Queries run in your browser on SQLite compiled to WebAssembly. The SQL is standard; where PostgreSQL or MySQL differ, the lessons say so. Every run starts from a fresh copy of the database, so you can't break anything."},
    play: `SELECT * FROM employees;

-- Try: SELECT * FROM orders;  SELECT * FROM order_items;`,
    setup: `
CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, city TEXT);
CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_id INTEGER REFERENCES departments(id), manager_id INTEGER REFERENCES employees(id), title TEXT, salary INTEGER, hired TEXT);
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE, city TEXT, signup TEXT);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT, price REAL NOT NULL);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id), order_date TEXT NOT NULL, status TEXT NOT NULL);
CREATE TABLE order_items (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), qty INTEGER NOT NULL, PRIMARY KEY (order_id, product_id));
INSERT INTO departments VALUES (1,'Engineering','Kochi'),(2,'Data','Bengaluru'),(3,'Sales','Mumbai'),(4,'HR','Kochi'),(5,'Legal',NULL);
INSERT INTO employees VALUES
 (1,'Meera',1,NULL,'CTO',250000,'2015-03-01'),(2,'Arjun',1,1,'Engineering Manager',180000,'2017-06-15'),
 (3,'Asha',1,2,'Senior Engineer',140000,'2019-01-10'),(4,'Ravi',1,2,'Engineer',95000,'2022-08-01'),
 (5,'Kiran',1,2,'Engineer',98000,'2023-02-20'),(6,'Priya',2,1,'Data Lead',170000,'2018-04-05'),
 (7,'Dev',2,6,'Data Scientist',120000,'2020-11-11'),(8,'Nisha',2,6,'ML Engineer',125000,'2021-07-19'),
 (9,'Sanjay',3,1,'Sales Head',150000,'2016-09-30'),(10,'Anu',3,9,'Account Executive',70000,'2022-01-03'),
 (11,'Rahul',3,9,'Account Executive',72000,'2023-05-22'),(12,'Fatima',4,1,'HR Manager',110000,'2019-10-14'),
 (13,'Joseph',4,12,'Recruiter',60000,'2024-03-11'),(14,'Lena',NULL,1,'Consultant',NULL,'2025-01-06');
INSERT INTO customers VALUES
 (1,'Akash','akash@mail.com','Kochi','2024-01-15'),(2,'Bina','bina@mail.com','Mumbai','2024-02-20'),
 (3,'Chetan','chetan@mail.com','Bengaluru','2024-03-05'),(4,'Diya','diya@mail.com','Kochi','2024-05-18'),
 (5,'Elias','elias@mail.com','Chennai','2024-07-01'),(6,'Farah','farah@mail.com','Mumbai','2024-09-12'),
 (7,'Gopal',NULL,'Bengaluru','2025-01-25'),(8,'Hema','hema@mail.com','Kochi','2025-03-30'),
 (9,'Isha','isha@mail.com','Chennai','2025-05-05');
INSERT INTO products VALUES
 (1,'Laptop','Electronics',75000),(2,'Headphones','Electronics',3500),(3,'Keyboard','Electronics',2500),
 (4,'Desk','Furniture',12000),(5,'Chair','Furniture',8500),(6,'Python Book','Books',900),
 (7,'SQL Book','Books',750),(8,'Monitor','Electronics',18000),(9,'Standing Mat','Furniture',2200);
INSERT INTO orders VALUES
 (1,1,'2025-01-05','delivered'),(2,1,'2025-02-14','delivered'),(3,2,'2025-02-20','delivered'),
 (4,3,'2025-03-03','cancelled'),(5,3,'2025-03-28','delivered'),(6,4,'2025-04-10','shipped'),
 (7,5,'2025-04-11','delivered'),(8,2,'2025-05-02','delivered'),(9,6,'2025-05-19','pending'),
 (10,1,'2025-06-07','delivered'),(11,7,'2025-06-20','delivered'),(12,4,'2025-07-01','delivered'),
 (13,3,'2025-07-15','shipped'),(14,8,'2025-08-02','delivered');
INSERT INTO order_items VALUES
 (1,1,1),(1,2,1),(2,6,2),(2,7,1),(3,4,1),(3,5,2),(4,8,1),(5,3,1),(5,2,2),(6,1,1),(6,8,2),
 (7,6,3),(8,2,1),(8,3,1),(9,5,1),(10,8,1),(10,3,1),(11,6,1),(11,7,2),(12,4,1),(13,1,1),(14,2,4);
`,
    M: [
        {
            id: "sqlb", t: "SQL Foundations", d: "SELECT, filtering, sorting, NULLs, aggregation and joins — the queries you'll write every day.", L: [
                {
                    id: "select", t: "SELECT, WHERE & operators", m: 20, b: `<p>SQL describes <b>what</b> you want; the database decides <b>how</b> to get it. A query reads rows from a table, filters them, and returns chosen columns.</p><ul><li><code>SELECT name, salary AS pay FROM employees</code> — pick and rename columns.</li><li><code>WHERE</code> filters rows: <code>=</code>, <code>&lt;&gt;</code> (not equal), <code>&lt;</code>, <code>&gt;=</code>, <code>AND</code>, <code>OR</code>, <code>NOT</code>.</li><li><code>IN (1, 2)</code>, <code>BETWEEN 50000 AND 100000</code> (inclusive), <code>LIKE 'A%'</code> (<code>%</code> = any text, <code>_</code> = one character).</li><li>Strings use single quotes: <code>'Kochi'</code>. Double quotes are for identifiers.</li></ul><div class="tip">Logical order of a query: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. That's why you can't use a SELECT alias inside WHERE.</div><p>The course database has <code>departments</code>, <code>employees</code>, <code>customers</code>, <code>products</code>, <code>orders</code> and <code>order_items</code>. Press <b>Show tables</b> anytime.</p>`,
                    c: `SELECT name, title, salary
FROM employees
WHERE salary >= 100000 AND title LIKE '%Engineer%';

SELECT name, city FROM customers WHERE city IN ('Kochi', 'Mumbai');

SELECT name, price FROM products WHERE price BETWEEN 1000 AND 10000;`,
                    k: "List the <code>name</code> and <code>salary</code> of employees in department 1 who earn more than 100000, highest salary first.",
                    s: `SELECT name, salary
FROM employees
WHERE dept_id = 1 AND salary > 100000
ORDER BY salary DESC;`, ordered: true
                },
                {
                    id: "nulls", t: "Sorting, LIMIT & NULLs", m: 20, b: `<p><code>ORDER BY salary DESC, name</code> sorts by several keys; <code>LIMIT 5 OFFSET 10</code> pages through results (MySQL/Postgres/SQLite; SQL Server uses <code>TOP</code>/<code>FETCH</code>). <code>DISTINCT</code> removes duplicate rows.</p><p><b>NULL means "unknown"</b>, and SQL uses three-valued logic: any comparison with NULL gives UNKNOWN, which WHERE treats as false.</p><ul><li><code>salary = NULL</code> never matches — use <code>salary IS NULL</code> / <code>IS NOT NULL</code>.</li><li><code>COALESCE(salary, 0)</code> returns the first non-NULL value.</li><li><code>NOT IN (subquery)</code> returns no rows if the subquery contains a NULL — a classic bug.</li><li>Aggregates ignore NULLs (<code>AVG</code> skips them); <code>COUNT(*)</code> counts rows, <code>COUNT(col)</code> counts non-NULL values.</li><li>NULLs sort first in SQLite/MySQL ascending, last in PostgreSQL; use <code>NULLS LAST</code> to be explicit.</li></ul>`,
                    c: `SELECT name, dept_id, salary FROM employees WHERE salary IS NULL OR dept_id IS NULL;

SELECT DISTINCT city FROM customers ORDER BY city;

SELECT COUNT(*) AS all_rows, COUNT(email) AS with_email FROM customers;

SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3;`,
                    k: "Show every employee's <code>name</code> and salary as <code>salary_or_zero</code> (use 0 when salary is NULL). Sort by <code>salary_or_zero</code> ascending, then name, and return only the first 3 rows.",
                    s: `SELECT name, COALESCE(salary, 0) AS salary_or_zero
FROM employees
ORDER BY salary_or_zero, name
LIMIT 3;`, ordered: true
                },
                {
                    id: "agg", t: "Aggregates, GROUP BY & HAVING", m: 25, b: `<p>Aggregate functions collapse many rows into one: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>. <code>GROUP BY</code> makes one output row per group.</p><ul><li>Every selected column must be either in <code>GROUP BY</code> or inside an aggregate (SQLite and old MySQL are lenient — PostgreSQL is strict, and you should be too).</li><li><code>WHERE</code> filters rows <i>before</i> grouping; <code>HAVING</code> filters groups <i>after</i> aggregation.</li><li><code>ROUND(AVG(x), 2)</code>; integer division: <code>5 / 2 = 2</code> in SQLite/Postgres — use <code>5.0 / 2</code> or <code>CAST</code>.</li></ul>`,
                    c: `SELECT category, COUNT(*) AS products, MIN(price) AS cheapest, MAX(price) AS priciest
FROM products
GROUP BY category;

SELECT status, COUNT(*) AS n
FROM orders
GROUP BY status
HAVING COUNT(*) > 1
ORDER BY n DESC;`,
                    k: "For each <code>dept_id</code> (ignore employees without a department), return <code>dept_id</code>, <code>headcount</code> and <code>avg_salary</code> rounded to 0 decimals — only for departments with at least 3 employees.",
                    s: `SELECT dept_id, COUNT(*) AS headcount, ROUND(AVG(salary)) AS avg_salary
FROM employees
WHERE dept_id IS NOT NULL
GROUP BY dept_id
HAVING COUNT(*) >= 3;`
                },
                {
                    id: "joins", t: "JOINs", m: 30, b: `<p>Joins combine rows from related tables using keys.</p><ul><li><code>INNER JOIN</code> — only rows that match on both sides.</li><li><code>LEFT JOIN</code> — every row from the left table; NULLs where the right side has no match. Use it to find "missing" things: <code>LEFT JOIN ... WHERE right.id IS NULL</code> (an <b>anti-join</b>).</li><li><code>RIGHT</code> / <code>FULL OUTER JOIN</code> — mirror image / both sides (SQLite 3.39+, Postgres; MySQL lacks FULL).</li><li><b>Self join</b>: join a table to itself, e.g. employee → manager.</li><li><code>CROSS JOIN</code> — every combination (careful: rows multiply).</li></ul><div class="tip">Put filters on the right table of a LEFT JOIN in the <code>ON</code> clause; putting them in WHERE silently turns it into an inner join.</div>`,
                    c: `-- employee with their department name
SELECT e.name, d.name AS department
FROM employees e
JOIN departments d ON d.id = e.dept_id;

-- self join: employee and manager
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;

-- anti-join: customers who never ordered
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;`,
                    k: "List every department's <code>name</code> with its number of employees as <code>headcount</code> — including departments with no employees (headcount 0).",
                    s: `SELECT d.name, COUNT(e.id) AS headcount
FROM departments d
LEFT JOIN employees e ON e.dept_id = d.id
GROUP BY d.id, d.name;`
                }
            ],
            iq: [
                ["B", `What is the difference between WHERE and HAVING?`, `<p>WHERE filters individual rows before grouping and can't use aggregates. HAVING filters groups after GROUP BY and can use aggregates (<code>HAVING COUNT(*) &gt; 5</code>). Put non-aggregate filters in WHERE — it reduces the rows that need grouping.</p>`],
                ["B", `Explain INNER, LEFT and FULL OUTER JOIN.`, `<p>INNER returns only matching pairs. LEFT returns all left rows plus matches (NULLs where none). FULL OUTER returns all rows from both sides, matching where possible. RIGHT is LEFT with the tables swapped.</p>`],
                ["B", `COUNT(*) vs COUNT(column) vs COUNT(DISTINCT column)?`, `<p><code>COUNT(*)</code> counts rows; <code>COUNT(col)</code> counts non-NULL values of col; <code>COUNT(DISTINCT col)</code> counts unique non-NULL values.</p>`],
                ["S", `Why does <code>WHERE id NOT IN (SELECT manager_id FROM employees)</code> return no rows?`, `<p>Because the subquery contains a NULL (the CEO has no manager). <code>x NOT IN (1, 2, NULL)</code> expands to <code>x &lt;&gt; 1 AND x &lt;&gt; 2 AND x &lt;&gt; NULL</code>; the last comparison is UNKNOWN, so the whole predicate is never true. Use <code>NOT EXISTS</code> (NULL-safe and usually optimized as an anti-join) or filter NULLs in the subquery.</p>`],
                ["S", `What is the logical processing order of a SELECT, and why does it matter?`, `<p>FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT (window functions evaluated here) → DISTINCT → ORDER BY → LIMIT/OFFSET. It explains why aliases from SELECT can't be used in WHERE (but can in ORDER BY), why window functions can't be filtered in WHERE (wrap them in a subquery/CTE), and why LIMIT applies after sorting.</p>`],
                ["S", `A LEFT JOIN query suddenly returns fewer rows after adding a filter. What happened?`, `<p>A condition on the right-hand table was placed in WHERE (<code>WHERE o.status = 'delivered'</code>). For unmatched left rows that column is NULL, the predicate is UNKNOWN, and those rows are dropped — effectively an inner join. Move the condition into the ON clause, or explicitly allow NULLs.</p>`],
                ["S", `How can a JOIN produce duplicate or inflated aggregates, and how do you fix it?`, `<p>Joining a one-to-many (or two independent one-to-many tables) multiplies rows — e.g. joining customers to orders <i>and</i> to support tickets, then summing order totals counts each order once per ticket ("fan-out"). Fix by aggregating each child table in its own subquery/CTE before joining, or by using <code>EXISTS</code> when you only need to filter.</p>`],
                ["S", `How do you find duplicate rows and delete all but one?`, `<p>Find: <code>GROUP BY email HAVING COUNT(*) &gt; 1</code>. Delete keeping the lowest id: <code>DELETE FROM t WHERE id NOT IN (SELECT MIN(id) FROM t GROUP BY email)</code>, or with a window function: rank rows with <code>ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)</code> in a CTE and delete where rn &gt; 1. Then add a UNIQUE constraint so it can't happen again.</p>`]
            ]
        },
        {
            id: "sqli", t: "Intermediate SQL", d: "Subqueries, CTEs, CASE, dates, set operations and changing data safely.", L: [
                {
                    id: "sub", t: "Subqueries & CTEs", m: 25, b: `<p>A <b>subquery</b> is a query inside another query.</p><ul><li><b>Scalar</b>: returns one value — <code>WHERE salary &gt; (SELECT AVG(salary) FROM employees)</code>.</li><li><b>IN / EXISTS</b>: test membership. <code>EXISTS</code> stops at the first match and is NULL-safe.</li><li><b>Correlated</b>: refers to the outer row, so it conceptually runs once per row (optimizers often rewrite it as a join).</li><li><b>Derived table</b>: a subquery in FROM.</li></ul><p>A <b>CTE</b> (<code>WITH name AS (...)</code>) names a subquery so complex queries read top-to-bottom. You can chain several CTEs, separated by commas.</p>`,
                    c: `-- employees earning above the company average
SELECT name, salary FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- customers with at least one delivered order (EXISTS)
SELECT c.name FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'delivered');

-- CTE: order totals, then the big ones
WITH order_totals AS (
    SELECT oi.order_id, SUM(oi.qty * p.price) AS total
    FROM order_items oi JOIN products p ON p.id = oi.product_id
    GROUP BY oi.order_id
)
SELECT * FROM order_totals WHERE total > 20000 ORDER BY total DESC;`,
                    k: "Find employees who earn more than the average salary of <b>their own department</b>. Return <code>name</code>, <code>dept_id</code>, <code>salary</code>.",
                    s: `SELECT e.name, e.dept_id, e.salary
FROM employees e
WHERE e.salary > (SELECT AVG(x.salary) FROM employees x WHERE x.dept_id = e.dept_id);`
                },
                {
                    id: "case", t: "CASE & conditional aggregation", m: 20, b: `<p><code>CASE WHEN cond THEN a WHEN cond2 THEN b ELSE c END</code> is SQL's if/else — use it in SELECT, ORDER BY, GROUP BY, even inside aggregates.</p><p><b>Conditional aggregation</b> counts or sums only matching rows, turning rows into columns (a pivot) in a single pass:</p><pre>SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END)
COUNT(*) FILTER (WHERE status = 'delivered')   -- PostgreSQL / SQLite</pre><p>This is far faster than running one query per status.</p>`,
                    c: `SELECT name, salary,
       CASE WHEN salary >= 150000 THEN 'band A'
            WHEN salary >= 100000 THEN 'band B'
            WHEN salary IS NULL THEN 'unknown'
            ELSE 'band C' END AS band
FROM employees
ORDER BY salary DESC;

SELECT category,
       SUM(CASE WHEN price >= 10000 THEN 1 ELSE 0 END) AS premium,
       SUM(CASE WHEN price < 10000 THEN 1 ELSE 0 END) AS budget
FROM products GROUP BY category;`,
                    k: "For each <code>customer_id</code> in orders, return <code>customer_id</code>, <code>delivered</code> (number of delivered orders) and <code>open_orders</code> (number of shipped + pending orders).",
                    s: `SELECT customer_id,
       SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered,
       SUM(CASE WHEN status IN ('shipped', 'pending') THEN 1 ELSE 0 END) AS open_orders
FROM orders
GROUP BY customer_id;`
                },
                {
                    id: "funcs", t: "Strings, dates & set operations", m: 25, b: `<p>Function names differ between databases — know the concepts, look up the syntax.</p><table><tr><th>Task</th><th>SQLite</th><th>PostgreSQL</th></tr><tr><td>Concatenate</td><td><code>a || b</code></td><td><code>a || b</code>, <code>concat()</code></td></tr><tr><td>Month bucket</td><td><code>strftime('%Y-%m', d)</code></td><td><code>date_trunc('month', d)</code></td></tr><tr><td>Days between</td><td><code>julianday(a) - julianday(b)</code></td><td><code>a::date - b::date</code></td></tr><tr><td>Add interval</td><td><code>date(d, '+7 days')</code></td><td><code>d + interval '7 days'</code></td></tr></table><p><b>Set operations</b> combine query results with the same columns: <code>UNION</code> (removes duplicates — costs a sort/hash), <code>UNION ALL</code> (keeps all, faster), <code>INTERSECT</code>, <code>EXCEPT</code>.</p><div class="tip">Store timestamps in UTC (<code>TIMESTAMPTZ</code> in Postgres) and convert at the edges.</div>`,
                    c: `SELECT UPPER(name) AS shout, LENGTH(name) AS len, SUBSTR(email, INSTR(email, '@') + 1) AS domain
FROM customers WHERE email IS NOT NULL;

SELECT strftime('%Y-%m', order_date) AS month, COUNT(*) AS orders
FROM orders GROUP BY month ORDER BY month;

-- cities where we have customers OR an office
SELECT city FROM customers
UNION
SELECT city FROM departments WHERE city IS NOT NULL;`,
                    k: "Monthly revenue: return <code>month</code> (format <code>YYYY-MM</code>) and <code>revenue</code> (sum of qty × price) for <b>delivered</b> orders only, ordered by month.",
                    s: `SELECT strftime('%Y-%m', o.order_date) AS month, SUM(oi.qty * p.price) AS revenue
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
JOIN products p ON p.id = oi.product_id
WHERE o.status = 'delivered'
GROUP BY month
ORDER BY month;`, ordered: true
                },
                {
                    id: "dml", t: "INSERT, UPDATE, DELETE & UPSERT", m: 25, b: `<ul><li><code>INSERT INTO t (cols) VALUES (...), (...)</code> or <code>INSERT INTO t SELECT ...</code>.</li><li><code>UPDATE t SET col = expr WHERE ...</code> — <b>always</b> write the WHERE first; run it as a SELECT to preview.</li><li><code>DELETE FROM t WHERE ...</code>.</li><li><b>UPSERT</b>: <code>INSERT ... ON CONFLICT (key) DO UPDATE SET col = excluded.col</code> (PostgreSQL/SQLite; MySQL: <code>ON DUPLICATE KEY UPDATE</code>).</li><li><code>RETURNING *</code> gives back the changed rows (PostgreSQL/SQLite).</li><li>Group related changes in a transaction: <code>BEGIN; ... COMMIT;</code> (or <code>ROLLBACK;</code>).</li></ul>`,
                    c: `INSERT INTO customers (name, email, city, signup)
VALUES ('Jaya', 'jaya@mail.com', 'Pune', '2025-09-01');

-- upsert: email already exists, so update the city instead
INSERT INTO customers (name, email, city, signup)
VALUES ('Akash', 'akash@mail.com', 'Goa', '2025-09-02')
ON CONFLICT (email) DO UPDATE SET city = excluded.city;

UPDATE products SET price = price * 0.9 WHERE category = 'Books' RETURNING name, price;

SELECT name, city FROM customers WHERE name IN ('Akash', 'Jaya');`,
                    k: "Give every employee in the <b>Data</b> department (look the department up by name, don't hard-code its id) a 10% raise. The checker then compares all salaries.",
                    s: `UPDATE employees
SET salary = salary * 1.1
WHERE dept_id = (SELECT id FROM departments WHERE name = 'Data');`,
                    ch: `SELECT id, salary FROM employees ORDER BY id;`
                }
            ],
            iq: [
                ["B", `What is a CTE and why use one?`, `<p>A Common Table Expression (<code>WITH x AS (...)</code>) is a named subquery scoped to one statement. It makes complex queries readable, lets you reference the same intermediate result several times, and enables recursion with <code>WITH RECURSIVE</code>.</p>`],
                ["B", `UNION vs UNION ALL?`, `<p>UNION removes duplicates (needs a sort or hash — slower); UNION ALL keeps every row. Use UNION ALL unless you actually need de-duplication.</p>`],
                ["B", `DELETE vs TRUNCATE vs DROP?`, `<p>DELETE removes selected rows (logged per row, fires triggers, can be rolled back). TRUNCATE empties the whole table quickly, resets storage (transactional in PostgreSQL, not in MySQL). DROP removes the table definition and data.</p>`],
                ["S", `Correlated subquery vs JOIN vs EXISTS — performance considerations?`, `<p>Logically a correlated subquery runs per outer row, but modern optimizers often decorrelate it into a semi-join. EXISTS can stop at the first match and is NULL-safe; IN with a large list or subquery may materialize. JOIN can duplicate rows when the child is one-to-many, requiring DISTINCT. Always check the plan (<code>EXPLAIN ANALYZE</code>) — the "right" form depends on the optimizer and indexes.</p>`],
                ["S", `Are CTEs materialized? What changed in PostgreSQL 12?`, `<p>Before PostgreSQL 12, CTEs were always materialized ("optimization fence") — predicates weren't pushed inside, which could be slow or useful as a hint. Since 12, non-recursive CTEs referenced once are inlined unless you write <code>AS MATERIALIZED</code>; you can force inlining with <code>NOT MATERIALIZED</code>. Other engines differ — check the plan.</p>`],
                ["S", `How do you safely run a large UPDATE or DELETE on a busy production table?`, `<ul><li>Preview with SELECT and count; take a backup or ensure point-in-time recovery.</li><li>Batch it (e.g. 5–10k rows per transaction by primary key ranges) to avoid long locks, huge WAL/undo, replication lag and bloat.</li><li>Run during low traffic, monitor locks and lag, make it idempotent and resumable.</li><li>For schema-wide changes, use online tools (pt-online-schema-change, gh-ost) or expand/contract migrations.</li></ul>`],
                ["S", `How would you implement an idempotent upsert for an event ingestion pipeline?`, `<p>Give each event a natural or producer-generated unique key, add a UNIQUE constraint, and use <code>INSERT ... ON CONFLICT (event_id) DO NOTHING</code> (or DO UPDATE with a "newer version wins" condition: <code>WHERE excluded.updated_at &gt; t.updated_at</code>). Retries then can't create duplicates. Batch inserts for throughput and keep the transaction short.</p>`],
                ["S", `Store money and timestamps — which data types and why?`, `<p>Money: fixed-point <code>NUMERIC(19,4)</code>/<code>DECIMAL</code> or integer minor units (paise/cents) — never FLOAT, which can't represent 0.1 exactly. Timestamps: store UTC instants with time zone awareness (<code>TIMESTAMPTZ</code> in PostgreSQL), keep the user's time zone separately if needed, and convert for display.</p>`]
            ]
        },
        {
            id: "sqla", t: "Advanced Queries", d: "Window functions, recursive CTEs and analytical patterns asked in senior interviews.", L: [
                {
                    id: "win1", t: "Window functions: ranking & top-N", m: 30, b: `<p>A <b>window function</b> computes a value across a set of rows related to the current row <i>without collapsing them</i> (unlike GROUP BY).</p><pre>func() OVER (PARTITION BY group_cols ORDER BY sort_cols)</pre><ul><li><code>ROW_NUMBER()</code> — 1, 2, 3, 4 (unique, ties broken arbitrarily unless ORDER BY is unique).</li><li><code>RANK()</code> — 1, 2, 2, 4 (gaps after ties). <code>DENSE_RANK()</code> — 1, 2, 2, 3.</li><li><code>NTILE(4)</code> — quartiles. <code>PERCENT_RANK()</code>, <code>CUME_DIST()</code>.</li><li>Aggregates as windows: <code>AVG(salary) OVER (PARTITION BY dept_id)</code>.</li></ul><div class="tip">Window functions run after WHERE/GROUP BY, so to filter on them ("top 1 per group") wrap the query in a CTE.</div>`,
                    c: `SELECT name, dept_id, salary,
       ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn,
       RANK()       OVER (ORDER BY salary DESC) AS company_rank,
       AVG(salary)  OVER (PARTITION BY dept_id) AS dept_avg
FROM employees
WHERE dept_id IS NOT NULL
ORDER BY dept_id, rn;`,
                    k: "Return the highest-paid employee in each department: <code>dept_id</code>, <code>name</code>, <code>salary</code> — one row per department (ignore employees without a department).",
                    s: `WITH ranked AS (
    SELECT dept_id, name, salary,
           ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn
    FROM employees
    WHERE dept_id IS NOT NULL
)
SELECT dept_id, name, salary FROM ranked WHERE rn = 1;`
                },
                {
                    id: "win2", t: "Running totals, LAG & LEAD", m: 30, b: `<p>With <code>ORDER BY</code> inside <code>OVER</code>, aggregates become cumulative. A <b>frame</b> limits which rows count:</p><pre>SUM(x) OVER (ORDER BY d ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)  -- running total
AVG(x) OVER (ORDER BY d ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)          -- 3-row moving average</pre><ul><li><code>LAG(col, 1)</code> / <code>LEAD(col, 1)</code> — value from the previous / next row: period-over-period change, gaps between events, churn.</li><li><code>FIRST_VALUE</code>, <code>LAST_VALUE</code> (watch the default frame!), <code>NTH_VALUE</code>.</li><li>The default frame with ORDER BY is <code>RANGE ... CURRENT ROW</code>, which includes ties — use <code>ROWS</code> when you mean rows.</li></ul>`,
                    c: `WITH daily AS (
    SELECT o.order_date AS d, SUM(oi.qty * p.price) AS revenue
    FROM orders o JOIN order_items oi ON oi.order_id = o.id JOIN products p ON p.id = oi.product_id
    WHERE o.status = 'delivered'
    GROUP BY o.order_date
)
SELECT d, revenue,
       SUM(revenue) OVER (ORDER BY d ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       revenue - LAG(revenue) OVER (ORDER BY d) AS change_vs_prev
FROM daily ORDER BY d;`,
                    k: "For every order return <code>customer_id</code>, <code>order_date</code> and <code>days_since_prev</code> — days since that customer's previous order (NULL for their first). Use <code>julianday()</code> for the difference.",
                    s: `SELECT customer_id, order_date,
       julianday(order_date) - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)) AS days_since_prev
FROM orders;`
                },
                {
                    id: "rec", t: "Recursive CTEs & hierarchies", m: 25, b: `<p><code>WITH RECURSIVE</code> repeatedly joins a query to its own previous result — the standard way to walk trees and graphs stored as parent pointers (org charts, categories, comment threads, bill of materials).</p><pre>WITH RECURSIVE tree AS (
    SELECT ... FROM t WHERE parent_id IS NULL        -- anchor
    UNION ALL
    SELECT ... FROM t JOIN tree ON t.parent_id = tree.id   -- recursive step
)
SELECT * FROM tree;</pre><ul><li>Track depth with a counter column and stop runaway recursion with <code>WHERE depth &lt; 20</code> (cycles!).</li><li>Also handy for generating series: dates, numbers.</li><li>Alternatives for read-heavy trees: materialized path (<code>'/1/2/7/'</code>), nested sets, closure tables, PostgreSQL <code>ltree</code>.</li></ul>`,
                    c: `-- full org chart with depth and path
WITH RECURSIVE org(id, name, depth, path) AS (
    SELECT id, name, 0, name FROM employees WHERE manager_id IS NULL
    UNION ALL
    SELECT e.id, e.name, org.depth + 1, org.path || ' > ' || e.name
    FROM employees e JOIN org ON e.manager_id = org.id
)
SELECT depth, path FROM org ORDER BY path;

-- generate a date series
WITH RECURSIVE days(d) AS (
    SELECT date('2025-01-01') UNION ALL SELECT date(d, '+1 day') FROM days WHERE d < '2025-01-07'
)
SELECT d FROM days;`,
                    k: "Return the <code>name</code> and <code>level</code> of everyone who reports to <b>Meera</b> directly or indirectly. Her direct reports are level 1, their reports level 2, and so on. Look Meera up by name.",
                    s: `WITH RECURSIVE chain(id, name, level) AS (
    SELECT id, name, 1 FROM employees
    WHERE manager_id = (SELECT id FROM employees WHERE name = 'Meera')
    UNION ALL
    SELECT e.id, e.name, chain.level + 1
    FROM employees e JOIN chain ON e.manager_id = chain.id
)
SELECT name, level FROM chain;`
                },
                {
                    id: "anal", t: "Analytical patterns: share of total, dedup, gaps & islands", m: 30, b: `<p>Patterns that appear in senior SQL interviews and real analytics work:</p><ul><li><b>Share of total</b>: <code>x / SUM(x) OVER ()</code> — an empty window is the whole result.</li><li><b>Dedup / latest row per key</b>: <code>ROW_NUMBER() OVER (PARTITION BY key ORDER BY updated_at DESC) = 1</code>.</li><li><b>Gaps and islands</b>: consecutive runs (login streaks, uptime). Trick: <code>date - ROW_NUMBER()</code> is constant inside a run, so group by it.</li><li><b>Funnels / retention</b>: conditional aggregation over events per user, cohort by signup month.</li><li><b>Median / percentiles</b>: <code>percentile_cont(0.5) WITHIN GROUP (ORDER BY x)</code> in PostgreSQL.</li></ul>`,
                    c: `-- gaps & islands: runs of consecutive order months per customer
WITH m AS (
    SELECT DISTINCT customer_id,
           CAST(strftime('%Y', order_date) AS INTEGER) * 12 + CAST(strftime('%m', order_date) AS INTEGER) AS month_no
    FROM orders
),
g AS (
    SELECT customer_id, month_no,
           month_no - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY month_no) AS grp
    FROM m
)
SELECT customer_id, MIN(month_no) AS run_start, COUNT(*) AS months_in_a_row
FROM g GROUP BY customer_id, grp
ORDER BY months_in_a_row DESC, customer_id;`,
                    k: "Return each product's <code>name</code> and its share of total <b>delivered</b> revenue as <code>pct</code> (percentage, rounded to 1 decimal). Only products that were sold in delivered orders.",
                    s: `SELECT p.name,
       ROUND(100.0 * SUM(oi.qty * p.price) / SUM(SUM(oi.qty * p.price)) OVER (), 1) AS pct
FROM order_items oi
JOIN orders o ON o.id = oi.order_id
JOIN products p ON p.id = oi.product_id
WHERE o.status = 'delivered'
GROUP BY p.id, p.name
ORDER BY pct DESC;`
                }
            ],
            iq: [
                ["B", `What is a window function and how is it different from GROUP BY?`, `<p>A window function computes over a set of related rows (the window) but returns a value on <i>every</i> row; GROUP BY collapses each group into one row. Example: show each employee with their department average.</p>`],
                ["B", `ROW_NUMBER vs RANK vs DENSE_RANK?`, `<p>For salaries 100, 90, 90, 80: ROW_NUMBER → 1, 2, 3, 4; RANK → 1, 2, 2, 4; DENSE_RANK → 1, 2, 2, 3.</p>`],
                ["S", `Write a query for the second-highest salary per department, handling ties.`, `<p>Use DENSE_RANK so ties share a rank and "second" means the second distinct salary:</p><pre>WITH r AS (
  SELECT dept_id, name, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dr
  FROM employees)
SELECT * FROM r WHERE dr = 2;</pre><p>Clarify with the interviewer whether ties should return multiple people, and what to return for departments with only one salary.</p>`],
                ["S", `Explain ROWS vs RANGE frames and a bug the default frame causes.`, `<p>ROWS counts physical rows; RANGE includes all peer rows with the same ORDER BY value. With ORDER BY and no frame, the default is <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>: running totals jump for tied dates, and <code>LAST_VALUE</code> returns the current row's value rather than the partition's last. Specify <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code> for LAST_VALUE.</p>`],
                ["S", `How do you calculate month-over-month retention for a cohort?`, `<p>Assign each user a cohort (month of first activity), compute activity months per user, then for each cohort count distinct users active in month offset 0, 1, 2… (<code>activity_month - cohort_month</code>) and divide by the cohort size. Implement with CTEs: first_seen → activity with offset → conditional aggregation or GROUP BY cohort, offset.</p>`],
                ["S", `Solve "find users with 3+ consecutive login days".`, `<p>Classic gaps and islands: deduplicate to one row per user per day, compute <code>day - ROW_NUMBER() OVER (PARTITION BY user ORDER BY day)</code> (as an integer day number) — constant within a consecutive run — then <code>GROUP BY user, grp HAVING COUNT(*) &gt;= 3</code>. Alternative: <code>LAG(day, 2)</code> and check it equals day − 2.</p>`],
                ["S", `How would you model and query a category tree efficiently?`, `<p>Adjacency list (parent_id) is simple and easy to update; read subtrees with recursive CTEs. For heavy reads: materialized path (fast prefix queries, needs updating on moves), closure table (ancestor/descendant pairs — fast queries any depth, more storage), nested sets (fast reads, expensive writes), or PostgreSQL <code>ltree</code>. Pick based on read/write ratio, depth and move frequency; guard recursion against cycles.</p>`],
                ["S", `What's the difference between percentile_cont and percentile_disc?`, `<p><code>percentile_cont</code> interpolates between values (the median of 1, 2, 3, 4 is 2.5); <code>percentile_disc</code> returns an actual value from the set (2). Both are ordered-set aggregates in PostgreSQL: <code>percentile_cont(0.5) WITHIN GROUP (ORDER BY x)</code>.</p>`]
            ]
        },
        {
            id: "sqld", t: "Database Design", d: "Keys, normalization, constraints and schema patterns that keep data correct.", L: [
                {
                    id: "norm", t: "Keys, normalization & relationships", m: 30, b: `<p>Good design stores each fact <b>once</b>, so it can't contradict itself.</p><ul><li><b>Primary key</b>: uniquely identifies a row. Surrogate (auto id/UUID) vs natural (email) — surrogates are stable, naturals can change.</li><li><b>Foreign key</b>: a column referencing another table's key; the database enforces the relationship.</li><li><b>1NF</b>: atomic values, no repeating groups (no "tags" CSV column). <b>2NF</b>: every non-key column depends on the <i>whole</i> key. <b>3NF</b>: no column depends on another non-key column (store dept_id, not dept_name, in employees).</li><li>Relationships: one-to-many (FK on the many side), many-to-many (a <b>junction table</b> with a composite key), one-to-one (FK + UNIQUE).</li><li><b>Denormalize</b> deliberately for read performance (reporting tables, counters, caches) — and own the cost of keeping copies in sync.</li></ul>`,
                    c: `CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE books (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    author_id INTEGER NOT NULL REFERENCES authors(id)
);
INSERT INTO authors VALUES (1, 'Guido'), (2, 'Ada');
INSERT INTO books VALUES (1, 'Python Tricks', 1), (2, 'Notes on Engines', 2);
SELECT b.title, a.name FROM books b JOIN authors a ON a.id = b.author_id;

-- foreign keys are enforced: uncomment to see the error
-- INSERT INTO books VALUES (3, 'Ghost Book', 99);`,
                    k: "Create <code>students(id, name)</code>, <code>courses(id, title)</code> and a junction table <code>enrollments(student_id, course_id, enrolled_on)</code> with a <b>composite primary key</b> (student_id, course_id) and <b>foreign keys</b> to both tables. Insert data so student 1 is enrolled in courses 1 and 2.",
                    s: `CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enrollments (
    student_id INTEGER NOT NULL REFERENCES students(id),
    course_id INTEGER NOT NULL REFERENCES courses(id),
    enrolled_on TEXT,
    PRIMARY KEY (student_id, course_id)
);
INSERT INTO students VALUES (1, 'Asha');
INSERT INTO courses VALUES (1, 'SQL'), (2, 'Python');
INSERT INTO enrollments VALUES (1, 1, '2025-09-01'), (1, 2, '2025-09-01');`,
                    ch: `SELECT (SELECT COUNT(*) FROM enrollments WHERE student_id = 1) AS enrolled,
       (SELECT COUNT(*) FROM pragma_table_info('enrollments') WHERE pk > 0) AS pk_columns,
       (SELECT COUNT(*) FROM pragma_foreign_key_list('enrollments')) AS foreign_keys;`
                },
                {
                    id: "cons", t: "Constraints, data types & integrity", m: 25, b: `<p>Constraints are rules the database enforces for every writer — application bugs can't bypass them.</p><ul><li><code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK (balance &gt;= 0)</code>, <code>DEFAULT 0</code>.</li><li><code>REFERENCES t(id) ON DELETE CASCADE | SET NULL | RESTRICT</code> — decide what happens to children.</li><li>Types: <code>INTEGER/BIGINT</code> ids, <code>NUMERIC</code> for money, <code>TEXT/VARCHAR</code>, <code>BOOLEAN</code>, <code>TIMESTAMPTZ</code>, <code>JSONB</code>, <code>UUID</code> (PostgreSQL).</li><li>SQLite uses flexible "type affinity" (use <code>STRICT</code> tables for real typing); PostgreSQL is strictly typed.</li><li>Partial unique index: <code>CREATE UNIQUE INDEX ... ON users(email) WHERE deleted_at IS NULL</code>.</li></ul>`,
                    c: `CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    age INTEGER CHECK (age BETWEEN 13 AND 120),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
INSERT INTO users (email, age) VALUES ('a@x.com', 30);
SELECT * FROM users;

-- each of these fails a constraint — uncomment one at a time:
-- INSERT INTO users (email, age) VALUES ('a@x.com', 40);
-- INSERT INTO users (email, age) VALUES ('b@x.com', 5);
-- INSERT INTO users (age) VALUES (25);`,
                    k: "Create a table <code>accounts</code> with <code>id</code> (primary key), <code>owner</code> (text, required) and <code>balance</code> (integer, required, default 0, must never be negative — use CHECK). Then insert owner 'Asha' with balance 500, and owner 'Ravi' using the default balance.",
                    s: `CREATE TABLE accounts (
    id INTEGER PRIMARY KEY,
    owner TEXT NOT NULL,
    balance INTEGER NOT NULL DEFAULT 0 CHECK (balance >= 0)
);
INSERT INTO accounts (owner, balance) VALUES ('Asha', 500);
INSERT INTO accounts (owner) VALUES ('Ravi');`,
                    ch: `SELECT owner, balance,
       (SELECT COUNT(*) FROM pragma_table_info('accounts') WHERE "notnull" = 1 AND name IN ('owner', 'balance')) AS required_cols,
       (SELECT sql LIKE '%CHECK%' FROM sqlite_master WHERE name = 'accounts') AS has_check
FROM accounts ORDER BY owner;`
                },
                {
                    id: "design", t: "Schema design patterns for real apps", m: 25, b: `<ul><li><b>Audit columns</b>: <code>created_at</code>, <code>updated_at</code>, <code>created_by</code>; full history via an audit/history table or temporal tables.</li><li><b>Soft delete</b>: <code>deleted_at</code> column + partial indexes; remember every query must filter it (views help). Hard delete for GDPR erasure.</li><li><b>Enums</b>: a lookup table (FK) when values change or carry data; CHECK/enum type when fixed.</li><li><b>Multi-tenancy</b>: <code>tenant_id</code> on every table + composite indexes, row-level security (PostgreSQL), or schema/database per tenant for isolation.</li><li><b>JSON columns</b> (<code>JSONB</code>) for genuinely flexible attributes — not to avoid modeling; index with GIN or expression indexes.</li><li><b>IDs</b>: BIGINT identity is compact and fast; UUIDv7 / ULID are time-ordered (index-friendly) and safe to expose and generate client-side.</li><li><b>Optimistic locking</b>: a <code>version</code> column checked on update.</li></ul>`,
                    c: `CREATE TABLE tickets (
    id INTEGER PRIMARY KEY,
    tenant_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'closed')),
    attrs TEXT,                              -- JSON for flexible fields
    version INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    deleted_at TEXT
);
CREATE INDEX idx_tickets_tenant_status ON tickets (tenant_id, status) WHERE deleted_at IS NULL;
CREATE VIEW live_tickets AS SELECT * FROM tickets WHERE deleted_at IS NULL;

INSERT INTO tickets (tenant_id, title, attrs) VALUES (1, 'Login broken', '{"priority": "high"}'), (1, 'Typo', NULL);
UPDATE tickets SET deleted_at = datetime('now') WHERE title = 'Typo';
SELECT id, title, status, json_extract(attrs, '$.priority') AS priority FROM live_tickets;`
                }
            ],
            iq: [
                ["B", `What is normalization? Explain 1NF, 2NF and 3NF briefly.`, `<p>Organizing tables so each fact is stored once, avoiding update/insert/delete anomalies. 1NF: atomic values, no repeating groups. 2NF: no partial dependency on part of a composite key. 3NF: no transitive dependency — non-key columns depend only on the key.</p>`],
                ["B", `Primary key vs unique key vs foreign key?`, `<p>A primary key uniquely identifies each row, is NOT NULL, one per table. A unique constraint also enforces uniqueness but allows NULLs (in most databases) and you can have many. A foreign key references another table's key to enforce relationships.</p>`],
                ["S", `When would you denormalize, and how do you keep the data consistent?`, `<p>When reads dominate and joins/aggregations are too slow: reporting tables, precomputed counters, search documents, materialized views. Keep consistency via triggers, transactional outbox + async consumers, scheduled rebuilds, or materialized view refresh; define which copy is the source of truth and monitor drift.</p>`],
                ["S", `UUID vs auto-increment primary keys — trade-offs?`, `<p>Auto-increment (BIGINT identity) is small, fast, index-friendly, but reveals volume, needs a central sequence and is awkward to merge across systems. Random UUIDv4 is globally unique and client-generatable, but 16 bytes and random inserts fragment B-tree indexes. UUIDv7/ULID add time ordering to fix locality. Common choice: BIGINT internally plus a public UUID, or UUIDv7 everywhere.</p>`],
                ["S", `Soft deletes — pros, cons and pitfalls?`, `<p>Pros: undo, audit, referential history. Cons: every query must filter <code>deleted_at IS NULL</code> (bugs leak "deleted" data), unique constraints break (use partial unique indexes), tables grow, and legal erasure may still require hard deletes. Alternatives: archive tables, event sourcing, or temporal tables.</p>`],
                ["S", `How would you design a multi-tenant SaaS database?`, `<p>Options: shared tables with <code>tenant_id</code> (cheapest, needs strict query scoping — PostgreSQL row-level security helps, composite indexes start with tenant_id); schema per tenant (better isolation, more migrations); database per tenant (strongest isolation, per-tenant backup/restore, highest ops cost). Often hybrid: shared for small tenants, dedicated for large/regulated ones. Plan for noisy neighbours and tenant-aware sharding.</p>`],
                ["S", `How do you run schema migrations with zero downtime?`, `<p>Expand/contract: add new columns/tables nullable or with defaults (no table rewrite), deploy code that writes both, backfill in batches, switch reads, then drop the old column in a later release. Create indexes concurrently (<code>CREATE INDEX CONCURRENTLY</code>), avoid long locks (set <code>lock_timeout</code>), keep migrations backward compatible with the running app version, and version them (Flyway/Liquibase/Alembic).</p>`]
            ]
        },
        {
            id: "sqlp", t: "Performance & Internals", d: "Indexes, query plans, transactions, isolation levels and scaling — the senior-engineer layer.", L: [
                {
                    id: "idx", t: "Indexes & EXPLAIN", m: 30, b: `<p>An index (usually a <b>B-tree</b>) keeps column values sorted with pointers to rows, turning full scans (O(n)) into lookups (O(log n)).</p><ul><li><b>Composite index</b> <code>(customer_id, status)</code> serves filters on <code>customer_id</code> and on <code>customer_id + status</code> — the <b>leftmost prefix</b> rule — but not on <code>status</code> alone.</li><li>Order columns: equality filters first, then range/sort columns.</li><li><b>Covering index</b>: contains every column the query needs, so the table isn't touched (<code>INCLUDE</code> in PostgreSQL).</li><li>Low-selectivity columns (booleans) rarely benefit; partial indexes do.</li><li>Every index slows writes and uses space — index for real query patterns.</li><li>Read plans: <code>EXPLAIN QUERY PLAN</code> (SQLite), <code>EXPLAIN ANALYZE</code> (PostgreSQL) — look for scans on big tables, row estimate errors and sorts.</li></ul>`,
                    c: `EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 3;

CREATE INDEX idx_orders_customer ON orders (customer_id);
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 3;

-- leftmost prefix: this index cannot help a filter on status alone
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE status = 'pending';`,
                    k: "Create an index so that <code>SELECT * FROM orders WHERE customer_id = 3 AND status = 'delivered'</code> can use one index for <b>both</b> conditions. The checker inspects the indexes on <code>orders</code>.",
                    s: `CREATE INDEX idx_orders_customer_status ON orders (customer_id, status);`,
                    ch: `SELECT MIN(1, COUNT(*)) AS has_composite_index FROM (
    SELECT m.name FROM sqlite_master m JOIN pragma_index_info(m.name) i
    WHERE m.type = 'index' AND m.tbl_name = 'orders' AND i.name IN ('customer_id', 'status')
    GROUP BY m.name HAVING COUNT(*) = 2
);`
                },
                {
                    id: "tx", t: "Transactions, isolation & locking", m: 30, b: `<p><b>ACID</b>: Atomic (all or nothing), Consistent (constraints hold), Isolated (concurrent transactions don't see each other's partial work), Durable (committed = survives crashes, via the write-ahead log).</p><table><tr><th>Isolation level</th><th>Prevents</th></tr><tr><td>Read Uncommitted</td><td>(almost nothing)</td></tr><tr><td>Read Committed (PostgreSQL default)</td><td>dirty reads</td></tr><tr><td>Repeatable Read (MySQL InnoDB default)</td><td>+ non-repeatable reads (PostgreSQL: snapshot, also phantoms)</td></tr><tr><td>Serializable</td><td>+ write skew — behaves as if one at a time</td></tr></table><ul><li><b>Lost update</b>: two transactions read-modify-write the same row. Fix with atomic updates (<code>SET stock = stock - 1</code>), <code>SELECT ... FOR UPDATE</code> (pessimistic) or a version column (optimistic).</li><li><b>MVCC</b> (PostgreSQL, InnoDB): readers don't block writers; old row versions are cleaned by VACUUM/purge.</li><li><b>Deadlocks</b>: lock rows in a consistent order, keep transactions short, retry on deadlock errors.</li></ul>`,
                    setup: `ALTER TABLE products ADD COLUMN version INTEGER NOT NULL DEFAULT 1;`,
                    c: `BEGIN;
UPDATE products SET price = price - 500 WHERE id = 1;
UPDATE products SET price = price + 500 WHERE id = 2;
SELECT id, name, price FROM products WHERE id IN (1, 2);
ROLLBACK;  -- undo both changes

SELECT id, name, price, version FROM products WHERE id IN (1, 2);`,
                    k: "<b>Optimistic locking</b>: a user loaded product 4 (Desk) when its <code>version</code> was 1. Write one UPDATE that sets its price to 11000 and increments <code>version</code> — but only if the version is still 1 (so a concurrent edit would update 0 rows).",
                    s: `UPDATE products
SET price = 11000, version = version + 1
WHERE id = 4 AND version = 1;`,
                    ch: `SELECT id, price, version FROM products WHERE id = 4;`
                },
                {
                    id: "opt", t: "Query optimization patterns", m: 30, b: `<ul><li><b>SARGable predicates</b>: <code>WHERE created_at &gt;= '2025-01-01'</code> can use an index; <code>WHERE YEAR(created_at) = 2025</code> can't (or needs an expression index).</li><li>Select only needed columns — enables covering indexes and reduces I/O.</li><li><b>Keyset pagination</b>: <code>WHERE (created_at, id) &gt; (:last_ts, :last_id) ORDER BY created_at, id LIMIT 20</code> is constant-time; <code>OFFSET 100000</code> reads and discards 100k rows.</li><li><b>N+1 queries</b> from ORMs: one query per parent row. Fetch with a join or <code>WHERE id IN (...)</code> batch.</li><li>Batch inserts/updates; use COPY / bulk loaders for big loads.</li><li>Keep statistics fresh (<code>ANALYZE</code>); bad estimates cause bad plans.</li><li>Use materialized views or summary tables for heavy dashboards.</li></ul>`,
                    c: `CREATE INDEX idx_orders_date_id ON orders (order_date, id);

-- page 1
SELECT id, order_date FROM orders ORDER BY order_date, id LIMIT 3;

-- next page: continue after the last row we saw (keyset / seek method)
SELECT id, order_date FROM orders
WHERE (order_date, id) > ('2025-02-20', 3)
ORDER BY order_date, id LIMIT 3;

EXPLAIN QUERY PLAN SELECT id FROM orders WHERE (order_date, id) > ('2025-02-20', 3) ORDER BY order_date, id LIMIT 3;`,
                    k: "Keyset pagination: the last row on the current page was order <code>id</code> 6 with <code>order_date</code> '2025-04-10'. Return the next page of 3 orders (<code>id</code>, <code>order_date</code>) ordered by order_date, id — using a row-value comparison, not OFFSET.",
                    s: `SELECT id, order_date FROM orders
WHERE (order_date, id) > ('2025-04-10', 6)
ORDER BY order_date, id
LIMIT 3;`, ordered: true
                },
                {
                    id: "scale", t: "Scaling: replication, partitioning & sharding", m: 25, b: `<ul><li><b>Vertical scaling</b> first: bigger machine, more RAM for cache, faster disks, connection pooling (PgBouncer). Most apps never need more.</li><li><b>Read replicas</b>: stream the WAL/binlog to replicas for read scaling and failover. Replication is usually async → <b>replica lag</b>: read-your-own-writes from the primary after a write.</li><li><b>Partitioning</b> (one database): split a huge table by range (month) or hash; queries prune partitions, and old data can be dropped instantly.</li><li><b>Sharding</b> (many databases): distribute rows by a shard key (tenant_id, user_id). Choose a key with even distribution that keeps related data together; cross-shard joins and transactions become hard. Tools: Citus, Vitess, or managed distributed SQL (CockroachDB, Spanner, Yugabyte).</li><li><b>Caching</b>: Redis in front for hot reads; plan invalidation.</li><li><b>CAP / PACELC</b>: under a network partition choose consistency or availability; otherwise trade latency vs consistency.</li><li><b>SQL vs NoSQL</b>: relational for transactions and flexible queries; key-value/document/wide-column stores for massive scale with known access patterns.</li></ul>`
                }
            ],
            iq: [
                ["B", `What is an index and what is the cost of having one?`, `<p>A data structure (typically a B-tree) that lets the database find rows by column values without scanning the table. Costs: extra storage, slower INSERT/UPDATE/DELETE (every index must be updated), and more memory pressure.</p>`],
                ["B", `What does ACID stand for?`, `<p>Atomicity (all-or-nothing), Consistency (constraints hold before and after), Isolation (concurrent transactions don't interfere), Durability (committed data survives crashes).</p>`],
                ["S", `A query got slow in production. Walk through how you debug it.`, `<ol><li>Find it: slow query log / <code>pg_stat_statements</code> — look at total time, not just per-call time.</li><li><code>EXPLAIN (ANALYZE, BUFFERS)</code>: seq scans on big tables, estimate vs actual row mismatches, nested loops over many rows, sorts spilling to disk.</li><li>Check indexes (missing, wrong column order, non-SARGable predicates), stale statistics (<code>ANALYZE</code>), parameter-dependent plans, lock waits, and data growth.</li><li>Fix, measure again, and add monitoring/regression checks.</li></ol>`],
                ["S", `Composite index (a, b): which queries can use it?`, `<p>Filters on <code>a</code>, on <code>a AND b</code>, <code>a = ? ORDER BY b</code>, and range on <code>a</code> (then b only partly). Not efficient for <code>b</code> alone (except via skip scans in some engines). Put equality columns first, then the range/sort column; consider making it covering with INCLUDE.</p>`],
                ["S", `Explain isolation anomalies: dirty read, non-repeatable read, phantom, lost update, write skew.`, `<ul><li>Dirty read: seeing another transaction's uncommitted data.</li><li>Non-repeatable read: re-reading a row returns a different value.</li><li>Phantom: re-running a range query returns new rows.</li><li>Lost update: two read-modify-write cycles overwrite each other.</li><li>Write skew: two transactions read overlapping data and write disjoint rows, jointly breaking an invariant (two doctors both go off-call). Only Serializable (or explicit locking/constraints) prevents it.</li></ul>`],
                ["S", `Optimistic vs pessimistic locking — when to use each?`, `<p>Pessimistic (<code>SELECT ... FOR UPDATE</code>) locks rows for the transaction — good for high contention and short transactions, risks waits and deadlocks. Optimistic (version column checked in the UPDATE, retry on 0 rows) — good for low contention and long user "think time" (web forms), no locks held. For counters, prefer atomic updates.</p>`],
                ["S", `How does MVCC work in PostgreSQL, and what is VACUUM for?`, `<p>Each row version has creating/deleting transaction ids (xmin/xmax). A transaction sees versions visible to its snapshot, so readers never block writers. UPDATE writes a new version; old versions become dead tuples. VACUUM reclaims them, updates the visibility map and prevents transaction-id wraparound; autovacuum must be tuned for high-churn tables or you get bloat.</p>`],
                ["S", `How would you choose a shard key, and what problems does sharding introduce?`, `<p>Pick a high-cardinality key that matches the main access pattern and keeps related data together (tenant_id, user_id), avoiding hotspots (not timestamps or celebrity users). Problems: cross-shard queries and joins, distributed transactions (sagas/2PC), rebalancing/resharding, global unique ids, uneven load and operational complexity. Exhaust vertical scaling, read replicas, caching and partitioning first.</p>`],
                ["S", `Why is OFFSET pagination slow and what do you use instead?`, `<p>OFFSET N makes the database produce and throw away N rows, so deep pages get linearly slower, and rows shift between pages when data changes. Keyset (seek) pagination filters with the last seen sort key — <code>WHERE (created_at, id) &gt; (?, ?) ORDER BY created_at, id LIMIT 20</code> — using an index on (created_at, id) for constant-time pages and stable results.</p>`]
            ]
        }
    ]
};
