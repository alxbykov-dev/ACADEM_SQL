/* ACADEM_SQL — English translations of lesson content (theory, examples, tasks, quizzes, game).
   Used when the interface language is EN; Russian originals stay in lessons-*.js.
   SQL code and database values are intentionally kept identical in both languages. */
var EN_CONTENT = { theory: {}, examples: {}, tasks: {}, quiz: {}, game: null };

/* EN translations: lessons l1-l5 (fragment of i18n-en.js) */
EN_CONTENT.theory.l1 = `
    <h3>What is a database</h3>
    <p>A <b>database (DB)</b> is an organized data store. A relational DB keeps data in <b>tables</b>: rows are records, columns are typed fields (number, text, date). Every table has a <b>primary key</b> (<code>id</code>) — a unique row number.</p>
    <p>A <b>DBMS</b> (database management system) is the program that stores tables and understands queries: PostgreSQL, MySQL, SQLite, ClickHouse, BigQuery.</p>

    <h3>What is SQL</h3>
    <p><b>SQL</b> (Structured Query Language) is a declarative language: you describe <i>what</i> you want to get, not how to compute it. Main areas:</p>
    <ul>
      <li><b>DQL</b> — data retrieval: <code>SELECT</code> (90% of an analyst's work);</li>
      <li><b>DDL</b> — structure: <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>;</li>
      <li><b>DML</b> — data changes: <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li>
    </ul>
    <p>Dialects differ slightly in function syntax. Analysts most often meet <b>PostgreSQL</b> (product databases), <b>BigQuery/Snowflake</b> (data warehouses), <b>ClickHouse</b> (logs, large volumes). In this tutorial queries run on <b>SQLite</b> right in the browser — the syntax is 95% compatible with PostgreSQL, and we flag the special cases.</p>

    <h3>Our learning database — “Academy”</h3>
    <p>It is a small online store + company. Seven tables, used by lessons 1–10; lesson 11 uses a second database, “Construction”:</p>
    <div class="table-wrap"><table>
      <tr><th>Table</th><th>What it stores</th><th>Example row</th></tr>
      <tr><td><code>customers</code></td><td>store customers</td><td>TekhnoServis LLC, Moscow, Wholesale</td></tr>
      <tr><td><code>orders</code></td><td>orders</td><td>order #12 of 2026-03-14, status “delivered”</td></tr>
      <tr><td><code>order_items</code></td><td>items inside an order</td><td>order 12 → product 3 × 2 pcs</td></tr>
      <tr><td><code>products</code></td><td>product catalog</td><td>Lenovo laptop, Electronics, 74 990</td></tr>
      <tr><td><code>employees</code></td><td>company employees</td><td>Ivanov A., Analytics department, 210 000</td></tr>
      <tr><td><code>departments</code></td><td>departments</td><td>Analytics, budget 4 500 000</td></tr>
      <tr><td><code>user_events</code></td><td>website events (funnel)</td><td>user 7, 2026-12-05, “added to cart”</td></tr>
    </table></div>
    <p>user_events.user_id are website visitors (1–30); they are not linked to customers (20) — in real databases “users” and “customers” are also different entities.</p>

    <h3>Your first query</h3>
    <p>The minimal query: <code>SELECT columns FROM table;</code>. Every query ends with a semicolon. <code>*</code> means “all columns”.</p>
    <pre><code>SELECT *
FROM products
LIMIT 5;</code></pre>
    <div class="note">💡 In real tasks never use <code>SELECT *</code> in production: pick only the columns you need — it is faster and clearer.</div>
  `;
EN_CONTENT.examples.l1 = ['All products (first 5)', 'Top 3 most expensive products', 'First five customers', 'How many orders are there in total?', 'Last 5 orders (date and total)'];
EN_CONTENT.tasks.l1 = [
  { intro: 'List <b>product names and prices</b> for all products, sorted by price ascending. Columns: <code>name</code>, <code>price</code>.',
    starter: 'SELECT name, price\nFROM products\n-- add sorting by price ascending\n;',
    hint: 'Sorting is ORDER BY column_name ASC (ascending, the default) or DESC (descending).' },
  { title: 'First five customers',
    intro: 'List <code>id</code> and <code>name</code> of the first five customers, sorted by <code>id</code> ascending.',
    starter: 'SELECT id, name\nFROM customers\n-- add sorting and LIMIT 5\n;',
    hint: 'Use ORDER BY id ASC and LIMIT 5.' },
  { title: 'Delivered orders',
    intro: 'Find <code>id</code>, <code>order_date</code> and <code>total</code> of delivered orders. Sort by <code>total</code> descending and keep the first 5.',
    starter: 'SELECT id, order_date, total\nFROM orders\n-- add WHERE and sorting\n;',
    hint: "WHERE status = 'доставлен' (the 'delivered' status), then ORDER BY total DESC LIMIT 5." },
  { title: 'Customers of Moscow',
    intro: 'List <code>name</code> and <code>city</code> of customers from Moscow (<code>Москва</code>), sorted by name alphabetically.',
    starter: 'SELECT name, city\nFROM customers\n-- add a condition on the city\n;',
    hint: "Add WHERE city = 'Москва' (Moscow) and ORDER BY name ASC." },
  { title: 'Electronics by price',
    intro: 'Find products in the <code>Электроника</code> (Electronics) category. List <code>name</code>, <code>category</code> and <code>price</code>, sorted by price descending.',
    starter: 'SELECT name, category, price\nFROM products\n-- add a category filter\n;',
    hint: 'WHERE category = \'Электроника\' (Electronics) and ORDER BY price DESC.' },
  { title: 'Expensive orders',
    intro: 'Find orders with a <code>total</code> of at least 50 000. List <code>id</code>, <code>customer_id</code> and <code>total</code>, sorted by total descending.',
    starter: 'SELECT id, customer_id, total\nFROM orders\n-- add a condition on the total\n;',
    hint: 'Use WHERE total >= 50000 and ORDER BY total DESC.' },
  { title: 'Books by ascending price',
    intro: 'List <code>name</code> and <code>price</code> of products in the <code>Книги</code> (Books) category, sorted by price ascending.',
    starter: 'SELECT name, price\nFROM products\n-- add a category filter and sorting\n;',
    hint: 'WHERE category = \'Книги\' (Books) and ORDER BY price ASC.' }
];
EN_CONTENT.quiz.l1 = [
  { q: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Question Language', 'Sequential Query Logic', 'Standard Query List'], explain: 'SQL is Structured Query Language — a structured query language.' },
  { q: 'Which operator selects columns from a table?', options: ['FETCH', 'SELECT', 'GET', 'SHOW'], explain: 'SELECT is the main data retrieval operator.' },
  { q: 'What does SELECT * FROM orders return?', options: ['Only order ids', 'All columns of all orders', 'The first row of the table', 'The number of orders'], explain: 'The asterisk means “all columns”.' },
  { q: 'How do you limit the number of rows in a result?', options: ['TOP 5 at the end', 'LIMIT 5', 'END 5', 'ROW 5'], explain: 'LIMIT n limits the result. SQL Server uses TOP n, the standard uses FETCH FIRST n ROWS.' }
];
EN_CONTENT.theory.l2 = `
    <h3>Selecting columns and computing values</h3>
    <p>In <code>SELECT</code> you can list not only columns but also expressions — they are computed “on the fly” and do not change the table data:</p>
    <pre><code>SELECT name,
       price * 0.9 AS price_with_discount,
       price * 0.9 * 1.2 AS price_back
FROM products;</code></pre>

    <h3>Aliases (AS)</h3>
    <p><code>AS</code> gives a column a clear name in the result. Aliases are required for computed columns and very handy in reports:</p>
    <pre><code>SELECT name AS "Product", price AS "Price"
FROM products;</code></pre>

    <h3>Sorting with ORDER BY</h3>
    <ul>
      <li><code>ORDER BY col</code> — ascending (ASC), <code>ORDER BY col DESC</code> — descending;</li>
      <li>multiple keys: <code>ORDER BY a, b</code> — first by <code>a</code>, ties broken by <code>b</code>;</li>
      <li>you can sort by a column that is not in SELECT (except in DISTINCT queries);</li>
      <li>without ORDER BY the row order is <b>not guaranteed</b> — in analytics we almost always write it explicitly.</li>
    </ul>

    <h3>Uniqueness with DISTINCT</h3>
    <p><code>SELECT DISTINCT city</code> removes duplicate rows. Try it: <code>SELECT DISTINCT status FROM orders</code> — “what statuses exist at all?”</p>

    <h3>Limiting rows</h3>
    <div class="table-wrap"><table>
      <tr><th>Dialect</th><th>Syntax</th></tr>
      <tr><td>SQLite / PostgreSQL / MySQL</td><td><code>LIMIT 10 OFFSET 5</code></td></tr>
      <tr><td>SQL Server</td><td><code>SELECT TOP 10 ...</code></td></tr>
      <tr><td>SQL standard</td><td><code>FETCH FIRST 10 ROWS ONLY</code></td></tr>
    </table></div>
  `;
EN_CONTENT.examples.l2 = ['Aliases and an expression', 'Unique customer cities', 'Sorting by two fields', 'What customer segments exist?', 'Price in thousands (computed column)'];
EN_CONTENT.tasks.l2 = [
  { intro: 'Build a list of <b>unique cities</b> where customers come from, in alphabetical order. Exactly one column, <code>city</code>, no duplicates, ascending.',
    starter: 'SELECT -- what to select and how to remove duplicates?\nFROM customers\n;',
    hint: 'DISTINCT removes duplicates, ORDER BY city sorts alphabetically.' }
];
EN_CONTENT.quiz.l2 = [
  { q: 'What does the DISTINCT keyword do?', options: ['Sorts the result', 'Removes duplicate rows', 'Deletes NULL', 'Selects the primary key'], explain: 'DISTINCT keeps only unique combinations of columns.' },
  { q: 'How do you sort values in descending order?', options: ['ORDER BY col DOWN', 'SORT BY col DESC', 'ORDER BY col DESC', 'ORDER BY col LAST'], explain: 'DESC means descending, ASC means ascending.' },
  { q: 'What happens with ORDER BY a, b?', options: ['First by b, then by a', 'First by a, ties broken by b', 'Error: two columns are not allowed', 'Random order'], explain: 'Sort keys work from left to right.' },
  { q: 'Will SELECT price * 0.9 change the data in the products table?', options: ['Yes, permanently', 'No, it is computed only for output', 'Yes, if there is no WHERE', 'Only with DISTINCT'], explain: 'SELECT computes values “on the fly”; the source table is not changed.' }
];
EN_CONTENT.theory.l3 = `
    <h3>Comparison operators</h3>
    <pre><code>WHERE price &gt; 5000
WHERE status = 'доставлен'
WHERE order_date &gt;= '2026-03-01'
WHERE status &lt;&gt; 'отменён'   -- not equal (also !=)</code></pre>
    <p>Text is compared <b>exactly</b>: case and spaces matter. Dates in our database are stored as strings in <code>YYYY-MM-DD</code> format — and that is convenient: lexicographic string comparison coincides with chronological order: <code>'2026-03-05' &lt; '2026-03-12'</code>.</p>

    <h3>Logical operators</h3>
    <ul>
      <li><code>AND</code> — both conditions true; <code>OR</code> — at least one; <code>NOT</code> — negation;</li>
      <li>precedence: <code>NOT</code> → <code>AND</code> → <code>OR</code>. If in doubt, use parentheses: <code>WHERE (a = 1 OR a = 2) AND b = 3</code>.</li>
    </ul>

    <h3>Handy operators</h3>
    <div class="table-wrap"><table>
      <tr><th>Operator</th><th>Example</th><th>Meaning</th></tr>
      <tr><td><code>IN</code></td><td><code>status IN ('новый','оплачен')</code></td><td>value is in the list</td></tr>
      <tr><td><code>NOT IN</code></td><td><code>city NOT IN ('Москва')</code></td><td>value is not in the list</td></tr>
      <tr><td><code>BETWEEN</code></td><td><code>price BETWEEN 1000 AND 5000</code></td><td>range, <b>bounds inclusive</b></td></tr>
      <tr><td><code>LIKE</code></td><td><code>name LIKE 'Книга%'</code></td><td>text pattern</td></tr>
      <tr><td><code>IS NULL</code></td><td><code>manager_id IS NULL</code></td><td>value is missing</td></tr>
    </table></div>
    <p>In LIKE: <code>%</code> matches any number of characters, <code>_</code> exactly one. <code>'%ноутбук%'</code> — contains, <code>'Но%'</code> — starts with “Но”.</p>

    <h3>The special case — NULL</h3>
    <p><code>NULL</code> means “no value”. You cannot compare with it in the usual way: <code>WHERE manager_id = NULL</code> always returns <b>nothing</b>. Correct: <code>IS NULL</code> / <code>IS NOT NULL</code>. And remember: any operation with NULL gives NULL, which is why <code>COALESCE(x, 0)</code> substitutes a default value.</p>
    <div class="warn">⚠️ A classic interview mistake: <code>WHERE col = NULL</code> instead of <code>WHERE col IS NULL</code>.</div>
  `;
EN_CONTENT.examples.l3 = ['Cheap electronics', 'New and paid orders', 'Books with LIKE', 'Employees without a manager', 'Products in a price range (BETWEEN)', 'Substring search (LIKE with OR)'];
EN_CONTENT.tasks.l3 = [
  { intro: 'Find all orders placed <b>in March 2026</b> with the “delivered” status. List <code>id</code>, <code>order_date</code>, <code>total</code>, sorted by <code>total</code> descending.',
    starter: "SELECT id, order_date, total\nFROM orders\nWHERE -- status and period (March 2026)\nORDER BY -- by total descending\n;",
    hint: "Dates are compared as strings: order_date >= '2026-03-01' AND order_date < '2026-04-01' (you don't have to include the March 31 boundary explicitly — this is even safer)." }
];
EN_CONTENT.quiz.l3 = [
  { q: 'What does WHERE price BETWEEN 1000 AND 5000 return?', options: ['Only values strictly between', 'Values from 1000 to 5000 inclusive', 'Only 1000 and 5000', 'An error'], explain: 'BETWEEN includes both bounds — it is equivalent to >= AND <=.' },
  { q: 'Why does WHERE manager_id = NULL find no rows?', options: ['NULL cannot be assigned', 'Comparison with NULL is always unknown — you need IS NULL', 'ORDER BY is required', 'It works, but slowly'], explain: 'NULL is not equal to anything, not even itself. Only IS NULL / IS NOT NULL.' },
  { q: "What does WHERE name LIKE 'Lap%' search for?", options: ['Contains “Lap” anywhere', 'Starts with “Lap”', 'Exactly “Lap”', 'Ends with “Lap”'], explain: '% at the end means any continuation of the string; at the beginning — search by suffix.' },
  { q: 'How should WHERE a = 1 OR a = 2 AND a = 3 be read?', options: ['(a=1 OR a=2) AND a=3', 'a=1 OR (a=2 AND a=3)', 'Always empty', 'Like a=1 AND a=2 AND a=3'], explain: 'AND binds tighter than OR. For clarity, write parentheses.' }
];
EN_CONTENT.theory.l4 = `
    <h3>Aggregate functions</h3>
    <div class="table-wrap"><table>
      <tr><th>Function</th><th>What it counts</th></tr>
      <tr><td><code>COUNT(*)</code></td><td>number of rows (in a group or overall)</td></tr>
      <tr><td><code>COUNT(col)</code></td><td>number of rows where <code>col</code> is not NULL</td></tr>
      <tr><td><code>SUM(col)</code> / <code>AVG(col)</code></td><td>sum / average (skips NULL)</td></tr>
      <tr><td><code>MIN(col)</code> / <code>MAX(col)</code></td><td>minimum / maximum</td></tr>
    </table></div>

    <h3>GROUP BY — grouping</h3>
    <p>Rows are first split into groups by a column value, then an aggregate is computed for each group:</p>
    <pre><code>SELECT category, COUNT(*) AS cnt, AVG(price) AS avg_price
FROM products
GROUP BY category;</code></pre>
    <div class="rule">📜 Rule: in SELECT after GROUP BY you may use only <b>grouping columns</b> and <b>aggregates</b>. Anything else is an error (in PostgreSQL/the standard).</div>

    <h3>Query execution order</h3>
    <ol>
      <li><code>FROM</code> — where rows come from;</li>
      <li><code>WHERE</code> — row filter <b>before</b> grouping;</li>
      <li><code>GROUP BY</code> — grouping;</li>
      <li><code>HAVING</code> — filter <b>on aggregates</b>, after grouping;</li>
      <li><code>SELECT</code> — building columns;</li>
      <li><code>ORDER BY</code> — sorting.</li>
    </ol>
    <p>Hence the main difference: <code>WHERE price &gt; 1000</code> filters rows before counting, <code>HAVING COUNT(*) &gt; 5</code> filters already computed groups.</p>

    <h3>Conditional aggregation</h3>
    <pre><code>SELECT COUNT(*) AS total,
       SUM(CASE WHEN status = 'доставлен' THEN 1 ELSE 0 END) AS delivered
FROM orders;</code></pre>
    <p>This is a “pivot table in a single query” — a technique from the CASE lesson, very popular in reports.</p>
  `;
EN_CONTENT.examples.l4 = ['Products by category', 'Order statuses', 'Customers who spent more than 30 000', 'Average order value by status', 'The whole company in one number'];
EN_CONTENT.tasks.l4 = [
  { intro: 'Compute <b>revenue by product category</b>: for each category, the sum of <code>quantity * unit_price</code> from <code>order_items</code> (column <code>revenue</code>). Two columns: <code>category</code> and <code>revenue</code>. Sort by revenue descending.<br><small>Hint: join <code>order_items</code> to <code>products</code> on <code>product_id = id</code> (JOIN lesson — if it is still ahead, use a subquery or plain FROM order_items, products with the condition in WHERE).</small>',
    starter: 'SELECT -- category and SUM(quantity * unit_price) AS revenue\nFROM order_items oi\nJOIN products p ON p.id = oi.product_id\nGROUP BY -- group by which column?\nORDER BY -- by revenue descending\n;',
    hint: 'JOIN first produces “item + category” rows, then GROUP BY p.category collapses them, and SUM computes revenue.' }
];
EN_CONTENT.quiz.l4 = [
  { q: 'What is the difference between WHERE and HAVING?', options: ['None', 'WHERE filters rows before GROUP BY, HAVING filters grouped results', 'HAVING works only without GROUP BY', 'WHERE can use aggregates, HAVING cannot'], explain: 'Order: WHERE → GROUP BY → HAVING. HAVING refers to aggregates (HAVING COUNT(*) > 5).' },
  { q: 'What does COUNT(*) return?', options: ['The number of columns', 'The number of rows', 'The number of unique rows', 'The maximum id'], explain: 'COUNT(*) counts rows (within a group, if GROUP BY is present).' },
  { q: 'SELECT city, COUNT(*) FROM customers GROUP BY country — what is wrong?', options: ['Nothing', 'city is not in GROUP BY — an error in standard SQL', 'COUNT(*) cannot be used with GROUP BY', 'HAVING is needed'], explain: 'Only grouping columns and aggregates are allowed in SELECT.' },
  { q: 'How does AVG treat NULL values?', options: ['Counts them as zeros', 'Excludes them from the computation', 'Always returns NULL', 'Raises an error'], explain: 'SUM/AVG/COUNT aggregates skip NULL — keep that in mind when interpreting results!' }
];
EN_CONTENT.theory.l5 = `
    <h3>Why join tables</h3>
    <p>Normalization stores related data separately: <code>orders</code> holds <code>customer_id</code> (a foreign key), while the customer name lives in <code>customers</code>. <code>JOIN</code> glues rows of two tables together by a condition:</p>
    <pre><code>SELECT o.id, c.name
FROM orders o
JOIN customers c ON c.id = o.customer_id;</code></pre>
    <p>Aliases <code>o</code>, <code>c</code> are required when the same table appears in a query or there are many columns.</p>

    <h3>JOIN types</h3>
    <div class="table-wrap"><table>
      <tr><th>Type</th><th>Rows in the result</th></tr>
      <tr><td><code>INNER JOIN</code></td><td>only <b>matching</b> rows of both tables</td></tr>
      <tr><td><code>LEFT JOIN</code></td><td><b>all</b> rows of the left table (from FROM); NULL on the right if no match</td></tr>
      <tr><td><code>RIGHT JOIN</code></td><td>symmetric to LEFT (all rows of the right table)</td></tr>
      <tr><td><code>FULL JOIN</code></td><td>all rows of both tables, missing parts are NULL</td></tr>
    </table></div>
    <pre><code>-- visually: INNER = intersection, LEFT = intersection + everything on the left
   [  A ∩ B  ]        [  A ∩ B  + all of A  ]</code></pre>

    <h3>As many JOINs as tables</h3>
    <p>Three or more tables are no problem: <code>orders → customers</code>, then <code>order_items → products</code>. Links: <code>orders.customer_id = customers.id</code>, <code>order_items.product_id = products.id</code>.</p>

    <h3>Self-join — a table with itself</h3>
    <p>When a row references another row of the same table (the manager in <code>employees.manager_id</code>):</p>
    <pre><code>SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;</code></pre>

    <h3>COALESCE — protection against NULL</h3>
    <p>LEFT JOIN produces NULL for “missing” rows. <code>COALESCE(SUM(o.total), 0)</code> turns NULL into 0 — so customers without orders appear correctly in reports.</p>
    <div class="note">💡 Analyst's rule: first ask “what should a missing link count as?” — 0, NULL, or a separate category. That decides INNER vs LEFT.</div>
  `;
EN_CONTENT.examples.l5 = ['Orders with customer names (INNER)', 'All employees and their departments (LEFT)', 'Self-join: employee and manager', 'Headcount by department (LEFT + GROUP BY)', 'Three tables at once: order → item → product'];
EN_CONTENT.tasks.l5 = [
  { intro: 'For <b>every</b> customer compute: <code>orders_count</code> (number of orders) and <code>spent</code> (sum of all orders). Customers <b>without orders</b> must also appear in the result with 0 values. Columns: <code>name</code>, <code>orders_count</code>, <code>spent</code>. Sort by <code>spent</code> descending.',
    starter: 'SELECT c.name,\n       COUNT(o.id) AS orders_count,\n       COALESCE(SUM(o.total), 0) AS spent\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY -- what do we group by?\nORDER BY -- by spent descending\n;',
    hint: 'LEFT JOIN from all customers; COUNT(o.id) gives 0 for customers without orders, and SUM gives NULL — hence COALESCE(..., 0). Group by c.id, c.name (lesson 4 rule).' }
];
EN_CONTENT.quiz.l5 = [
  { q: 'What does INNER JOIN return when a right-side row has no match?', options: ['A row with NULL', 'The row appears in the result', 'The row does not appear in the result', 'An error'], explain: 'INNER JOIN keeps only the intersection (matching pairs).' },
  { q: 'In LEFT JOIN, a left-table row without a right-side match...', options: ['is not shown', 'is shown with NULLs in the right-side columns', 'is shown with 0', 'causes an error'], explain: 'LEFT = everything from the left + matches; missing parts are NULL.' },
  { q: 'Why use COALESCE(SUM(total), 0)?', options: ['To speed up the query', 'To replace NULL with 0 in a report', 'To drop duplicates', 'To round the sum'], explain: 'COALESCE returns the first non-NULL value — standard protection against NULL in aggregates.' },
  { q: 'What is a self-join?', options: ['Joining a table to itself', 'Joining two identical databases', 'A JOIN without ON', 'A subquery in FROM'], answer: 0, explain: 'The classic example is an employee and their manager in the same employees table.' }
];

/* EN translations: lessons l6-l11, cheat, interview (fragment) */
EN_CONTENT.theory.l6 = `
    <h3>Subquery — a query inside a query</h3>
    <p>A subquery returns a value or a table that the outer query works with.</p>

    <h4>1. In WHERE — a scalar subquery</h4>
    <pre><code>SELECT name, price
FROM products
WHERE price &gt; (SELECT AVG(price) FROM products);</code></pre>

    <h4>2. In WHERE with IN</h4>
    <pre><code>SELECT name
FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE total &gt; 50000);</code></pre>

    <h4>3. In FROM — a derived table</h4>
    <pre><code>SELECT *
FROM (SELECT customer_id, SUM(total) AS spent
      FROM orders GROUP BY customer_id) t
WHERE spent &gt; 30000;</code></pre>

    <h3>CTE — Common Table Expression (WITH)</h3>
    <p><code>WITH</code> gives a query result a <b>name</b> before the main query. It reads top-down, and the result can be referenced several times:</p>
    <pre><code>WITH monthly AS (
    SELECT strftime('%Y-%m', order_date) AS m,
           SUM(total) AS revenue
    FROM orders
    GROUP BY m
)
SELECT * FROM monthly ORDER BY m;</code></pre>
    <div class="rule">📜 Rule: in PostgreSQL, WITH can be used in subqueries and in other CTEs; in SQLite/PostgreSQL 12+ a CTE result can be “materialized” — don't forget indexes on large data.</div>

    <h3>When to choose what</h3>
    <div class="table-wrap"><table>
      <tr><th>Tool</th><th>When it's handy</th></tr>
      <tr><td>Subquery in WHERE</td><td>one or two simple conditions (average, list of ids)</td></tr>
      <tr><td>Derived table</td><td>an intermediate aggregate used once</td></tr>
      <tr><td>CTE (WITH)</td><td>several steps, readability, reuse, funnels and hierarchies</td></tr>
    </table></div>
    <p>In interviews they ask precisely about <b>readability</b>: a CTE turns a query into a sequence of named steps — that is how all “analytical” SQL scripts are written.</p>
  `;
EN_CONTENT.examples.l6 = ['Products more expensive than the average price', 'The most expensive order and its customer', 'CTE: an aggregate as a separate step', 'The most expensive product (subquery in WHERE)', 'CTE: maximum per category'];
EN_CONTENT.tasks.l6 = [
  { intro: 'Write a CTE <code>cust_orders</code> (aggregate over orders), then select from it the <b>customers with strictly more than 2 orders</b>. Result columns: <code>name</code> (customer name), <code>orders_count</code> (number of orders), <code>spent</code> (order total). Sort by <code>spent</code> descending.',
    starter: 'WITH cust_orders AS (\n  SELECT customer_id, COUNT(*) AS cnt, SUM(total) AS spent\n  FROM orders\n  GROUP BY customer_id\n)\nSELECT c.name, -- orders_count and spent from the CTE\nFROM cust_orders co\nJOIN customers c ON c.id = co.customer_id\nWHERE -- number of orders > 2\nORDER BY -- by spent descending\n;',
    hint: 'The CTE already computed cnt and spent — in the outer query just take co.cnt AS orders_count, co.spent AS spent and filter with WHERE co.cnt > 2.' }
];
EN_CONTENT.quiz.l6 = [
  { q: 'What does WITH do in SQL?', options: ['Joins tables', 'Creates a named temporary result (CTE) for the main query', 'Drops temporary tables', 'Starts a transaction'], explain: 'WITH defines a CTE: a named step that the main SELECT refers to.' },
  { q: 'A subquery in FROM is a...', options: ['correlated subquery', 'derived table', 'index', 'VIEW'], explain: 'SELECT ... FROM (SELECT ...) AS t is the classic derived table.' },
  { q: 'A correlated subquery is a query...', options: ['that uses no tables', 'that references columns of the outer query', 'that always returns 1 row', 'that is written in WITH'], explain: '“Correlation” means a link to the outer query; it often runs for every outer row.' },
  { q: 'The main advantage of a CTE over a subquery in FROM:', options: ['It is always faster', 'Readability: named steps, can be referenced twice', 'CTEs cannot be used in WHERE', 'CTEs work only with JOIN'], explain: 'Readability and name reuse are why CTEs became the standard of analytical SQL.' }
];
EN_CONTENT.theory.l7 = `
    <h3>CASE syntax</h3>
    <pre><code>CASE
  WHEN condition1 THEN value1
  WHEN condition2 THEN value2
  ELSE default_value
END</code></pre>
    <p>Conditions are checked top-down; the <b>first</b> true one wins. <code>ELSE</code> is optional — without it the result is NULL.</p>

    <h3>Three ways to use it</h3>
    <h4>1. A new column in SELECT</h4>
    <pre><code>SELECT name, price,
       CASE WHEN price &gt;= 10000 THEN 'expensive'
            ELSE 'cheap' END AS price_group
FROM products;</code></pre>

    <h4>2. Conditional aggregate (a summary in one query)</h4>
    <pre><code>SELECT COUNT(*) AS total,
       SUM(CASE WHEN status = 'delivered' THEN 1 END) AS delivered,
       SUM(CASE WHEN status = 'cancelled' THEN 1 END) AS cancelled
FROM orders;</code></pre>
    <p>Here <code>CASE</code> without <code>ELSE</code> yields NULL for “other” rows, and <code>SUM</code> skips NULL — giving a “count by flag”.</p>

    <h4>3. Grouping by an expression</h4>
    <pre><code>SELECT CASE WHEN salary &gt;= 150000 THEN 'high'
            WHEN salary &gt;= 100000 THEN 'medium'
            ELSE 'low' END AS salary_level,
       COUNT(*) AS emp_cnt
FROM employees
GROUP BY salary_level;</code></pre>
    <div class="note">💡 CASE is “IF in SQL” (in Excel that is IF). Analysts use it for buckets, segments, flags and funnels.</div>
  `;
EN_CONTENT.examples.l7 = ['Expensive/cheap', 'Status summary in one row', 'Salary levels by department', 'Three product tiers in each category', 'Conditional aggregate: large orders by status'];
EN_CONTENT.tasks.l7 = [
  { intro: 'Segment customers by the sum of all their orders: <b>≥ 50 000 → “VIP”</b>, <b>≥ 20 000 → “Средний” (Medium)</b>, <b>otherwise (including customers without orders) → “Новый” (New)</b>. Columns: <code>name</code>, <code>segment</code>. Sort by purchase total descending.',
    starter: "SELECT c.name,\n       CASE\n         WHEN SUM(o.total) >= 50000 THEN 'VIP'\n         WHEN SUM(o.total) >= 20000 THEN 'Средний'\n         ELSE 'Новый'\n       END AS segment\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY -- by customer\nORDER BY -- by total descending\n;",
    hint: 'CASE reads WHEN top-down — VIP is checked first. For customers without orders SUM returns NULL: comparisons NULL >= 50000 are unknown (not TRUE), so they honestly fall into ELSE «Новый» (New).' }
];
EN_CONTENT.quiz.l7 = [
  { q: 'How does CASE choose a branch?', options: ['By the last WHEN', 'By the first true WHEN, top-down', 'Randomly', 'By ELSE'], explain: 'Order matters: put the stricter condition first.' },
  { q: 'What does CASE without ELSE return if no WHEN matched?', options: ['0', 'An empty string', 'NULL', 'An error'], explain: 'No match without ELSE → NULL (keep that in mind for aggregation).' },
  { q: "What does COUNT(CASE WHEN status = 'paid' THEN 1 END) count?", options: ['All rows', 'Rows with the “paid” status', 'NULL values', 'The number of statuses'], explain: 'For other rows the expression yields NULL, and COUNT(col) does not count NULL.' },
  { q: 'How is CASE different from WHERE?', options: ['No difference', 'CASE creates a value in the result, WHERE discards rows', 'CASE works only in GROUP BY', 'WHERE is always faster'], explain: 'CASE does not filter — it transforms/labels rows. Filtering is WHERE/HAVING’s job.' }
];
EN_CONTENT.theory.l8 = `
    <h3>Why window functions are the core of analytical SQL</h3>
    <p><code>GROUP BY</code> collapses rows, while a <b>window function</b> computes a value for every row <i>without changing</i> the result set:</p>
    <pre><code>function() OVER (
    PARTITION BY ...   -- “group” within a row (optional)
    ORDER BY ...       -- order inside the window (for ranks and running totals)
)</code></pre>

    <h3>Ranks</h3>
    <pre><code>SELECT name, salary,
       RANK()       OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dense_rnk,
       ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn
FROM employees;</code></pre>
    <div class="table-wrap"><table>
      <tr><th>Function</th><th>On equal values</th></tr>
      <tr><td><code>ROW_NUMBER()</code></td><td>unique numbers 1,2,3… (ties are broken arbitrarily)</td></tr>
      <tr><td><code>RANK()</code></td><td>same rank + a gap: 1, 1, 3</td></tr>
      <tr><td><code>DENSE_RANK()</code></td><td>same rank without gaps: 1, 1, 2</td></tr>
    </table></div>

    <h3>Aggregates in a window — running totals</h3>
    <pre><code>SELECT id, customer_id, order_date, total,
       SUM(total) OVER (PARTITION BY customer_id
                        ORDER BY order_date, id) AS running_total
FROM orders;</code></pre>
    <p>Without <code>PARTITION BY</code> — the sum over the whole table; with it — “each customer's running total by date”.</p>

    <h3>LAG / LEAD — neighboring rows</h3>
    <pre><code>SELECT id, order_date, total,
       LAG(total)  OVER (PARTITION BY customer_id ORDER BY order_date, id) AS prev_total,
       LEAD(total) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS next_total
FROM orders;</code></pre>
    <p><code>LAG</code> — the value of the preceding row, <code>LEAD</code> — of the following row. Month-over-month deltas, “days between orders”, MoM growth are built on them.</p>

    <h3>Typical analyst tasks</h3>
    <ul>
      <li><b>Top-N in a group</b>: ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC) ≤ 3;</li>
      <li><b>Running total / progress to a goal</b>: SUM() OVER (ORDER BY ...);</li>
      <li><b>Change vs previous period</b>: LAG(metric) OVER (ORDER BY month);</li>
      <li><b>First/last order</b>: MIN() OVER (PARTITION BY customer) or ROW_NUMBER with ORDER BY date.</li>
    </ul>
  `;
EN_CONTENT.examples.l8 = ['Salary rank within a department', "A customer's running order total", 'LAG: difference from the previous order', 'Overall salary ranking (ROW_NUMBER)', 'Running total over the whole orders table'];
EN_CONTENT.tasks.l8 = [
  { intro: 'For each order compute the <b>customer’s running purchase total</b> — the sum of all of this customer’s orders by date, including the current one (column <code>running_total</code>). List <code>id</code>, <code>customer_id</code>, <code>order_date</code>, <code>total</code>, <code>running_total</code>. Sort by <code>customer_id</code>, then <code>order_date</code>, then <code>id</code>.',
    starter: 'SELECT id, customer_id, order_date, total,\n       -- SUM(total) OVER (PARTITION BY ... ORDER BY ...) AS running_total\nFROM orders\nORDER BY customer_id, order_date, id\n;',
    hint: 'PARTITION BY customer_id — the window restarts for each customer; ORDER BY order_date, id inside the window defines the accumulation order (and makes the result deterministic).' }
];
EN_CONTENT.quiz.l8 = [
  { q: 'The main difference between a window function and GROUP BY:', options: ['None', 'A window function does not collapse rows — the value is added to every row', 'Window functions are faster', 'GROUP BY cannot be used with aggregates'], explain: 'GROUP BY: 1 row per group. OVER(): as many rows as before, plus a new column.' },
  { q: 'RANK() on equal values: 1, 1, ...?', options: ['2', '3', '1', 'NULL'], explain: 'RANK: 1, 1, 3 — after a tie comes a gap. DENSE_RANK would give 1, 1, 2.' },
  { q: 'How is ROW_NUMBER different from RANK?', options: ['No difference', 'ROW_NUMBER always gives unique consecutive numbers without gaps', 'ROW_NUMBER works only without ORDER BY', 'ROW_NUMBER counts rows'], explain: 'ROW_NUMBER does not “respect” ties — every row gets its own number.' },
  { q: 'What does LAG(total) OVER (ORDER BY order_date) return?', options: ['The sum of previous rows', 'The total of the previous row in the window', 'The next row', 'The window average'], explain: 'LAG — “lag behind”: the value of row N-1; LEAD — the opposite, row N+1.' }
];
EN_CONTENT.theory.l9 = `
    <h3>How dates are stored in SQL</h3>
    <div class="table-wrap"><table>
      <tr><th>DBMS</th><th>Type</th><th>Example</th></tr>
      <tr><td>PostgreSQL</td><td><code>DATE</code>, <code>TIMESTAMP</code></td><td>2026-03-05, 2026-03-05 14:30</td></tr>
      <tr><td>SQLite</td><td><code>TEXT</code> ISO-8601</td><td>'2026-03-05'</td></tr>
      <tr><td>BigQuery</td><td><code>DATE</code>, <code>TIMESTAMP</code></td><td>2026-03-05</td></tr>
    </table></div>
    <p>The <code>YYYY-MM-DD</code> format sorts and compares lexicographically — which is why <code>WHERE order_date &gt;= '2026-03-01'</code> works as a date comparison in SQLite.</p>

    <h3>Date functions across dialects</h3>
    <div class="table-wrap"><table>
      <tr><th>Task</th><th>SQLite (this tutorial)</th><th>PostgreSQL</th><th>BigQuery</th></tr>
      <tr><td>year-month</td><td><code>strftime('%Y-%m', d)</code></td><td><code>TO_CHAR(d, 'YYYY-MM')</code> / <code>DATE_TRUNC('month', d)</code></td><td><code>FORMAT_DATE('%Y-%m', d)</code></td></tr>
      <tr><td>year / month</td><td><code>CAST(strftime('%Y', d) AS INT)</code></td><td><code>EXTRACT(YEAR FROM d)</code></td><td><code>EXTRACT(YEAR FROM d)</code></td></tr>
      <tr><td>shift a date</td><td><code>date(d, '+7 days')</code></td><td><code>d + INTERVAL '7 days'</code></td><td><code>DATE_ADD(d, INTERVAL 7 DAY)</code></td></tr>
      <tr><td>difference in days</td><td><code>julianday(d2) - julianday(d1)</code></td><td><code>d2 - d1</code></td><td><code>DATE_DIFF(d2, d1, DAY)</code></td></tr>
    </table></div>
    <p>Grouping by month is a basic technique for time series and dashboards:</p>
    <pre><code>SELECT strftime('%Y-%m', order_date) AS month, SUM(total) AS revenue
FROM orders GROUP BY month ORDER BY month;</code></pre>

    <h3>Text functions</h3>
    <div class="table-wrap"><table>
      <tr><th>Operation</th><th>SQLite / standard</th><th>PostgreSQL</th></tr>
      <tr><td>concatenation</td><td><code>a || ' ' || b</code></td><td><code>a || ' ' || b</code> or <code>CONCAT</code></td></tr>
      <tr><td>length</td><td><code>LENGTH(s)</code></td><td><code>LENGTH(s)</code></td></tr>
      <tr><td>case</td><td><code>UPPER(s)</code>, <code>LOWER(s)</code></td><td>same</td></tr>
      <tr><td>trimming</td><td><code>TRIM(s)</code></td><td><code>TRIM(s)</code></td></tr>
      <tr><td>substring</td><td><code>SUBSTR(s, 1, 5)</code></td><td><code>SUBSTRING(s FROM 1 FOR 5)</code></td></tr>
      <tr><td>replace</td><td><code>REPLACE(s, 'a', 'o')</code></td><td><code>REPLACE(s, 'a', 'o')</code></td></tr>
    </table></div>
  `;
EN_CONTENT.examples.l9 = ['Orders and revenue by month', 'Shift a date by 7 days', 'Text: concatenation and length', 'Year and month as separate fields', 'Orders by year', 'Date in DD.MM.YYYY format'];
EN_CONTENT.tasks.l9 = [
  { intro: 'Build a monthly report: for each month of 2026 — <code>month</code> (format <code>YYYY-MM</code>), <code>orders_count</code> (number of orders) and <code>revenue</code> (sum of <code>total</code>, rounded to 2 decimals). Sort by month ascending.',
    starter: "SELECT strftime('%Y-%m', order_date) AS month,\n       COUNT(*) AS orders_count,\n       -- ROUND(SUM(total), 2) AS revenue\nFROM orders\nGROUP BY -- group by what?\nORDER BY -- by month ascending\n;",
    hint: "GROUP BY month can use the alias (it is already computed in both SQLite and PostgreSQL). The month format comes from strftime('%Y-%m', order_date)." }
];
EN_CONTENT.quiz.l9 = [
  { q: "Why can SQLite compare WHERE order_date > '2026-01-01'?", options: ['Only for leap years', 'Dates are stored as YYYY-MM-DD, and lexicographic order coincides with chronological order', 'SQLite converts strings to dates by itself', 'It works only with an index'], explain: 'ISO format is designed so that string comparison = chronological comparison.' },
  { q: "What does strftime('%Y-%m', '2026-03-05') return?", options: ['2026-03', '05-03-2026', '2026', 'March2026'], explain: '%Y is the year, %m is the month with a leading zero.' },
  { q: 'How do you “glue” two strings in SQLite?', options: ['CONCAT(a, b) only', 'a || b', 'a + b', 'JOIN(a, b)'], explain: 'The || operator is concatenation (CONCAT(a, b) also works in PostgreSQL).' },
  { q: 'Between 2026-01-01 and 2026-01-31 inclusive falls...', options: ['only 01.01', 'the whole of January', 'February', 'nothing'], explain: 'BETWEEN includes both bounds — January 31 is the last day of the period.' }
];
EN_CONTENT.theory.l10 = `
    <h3>How an analyst turns a task into a query</h3>
    <ol>
      <li><b>Pin down the metric</b>: “revenue” = SUM(quantity × unit_price)? or SUM(total)? Over which period?</li>
      <li><b>Define the grain</b>: one result row = a month? a customer? a product?</li>
      <li><b>Build in steps</b> (CTEs): base selection → filters → aggregate → sorting.</li>
      <li><b>Sanity-check the result</b>: NULLs, duplicates, “what about customers without orders?”, does the sum reconcile with total revenue.</li>
    </ol>

    <h3>Funnel</h3>
    <p>A sequence of steps users pass through: <code>view → cart → checkout → purchase</code>. Count <b>unique</b> users at each step:</p>
    <pre><code>SELECT event_type,
       COUNT(DISTINCT user_id) AS users
FROM user_events
GROUP BY event_type
ORDER BY CASE event_type
           WHEN 'view' THEN 1 WHEN 'cart' THEN 2
           WHEN 'checkout' THEN 3 WHEN 'purchase' THEN 4
         END;</code></pre>
    <p><code>COUNT(DISTINCT user_id)</code> — a user with five views is counted once. Conversion is the next step: <code>100.0 * purchase / view</code> (multiply by 1.0/100.0 so the division is fractional).</p>

    <h3>Anti-join — “who is missing”</h3>
    <pre><code>-- customers who have NO orders
SELECT c.name FROM customers c
WHERE c.id NOT IN (SELECT customer_id FROM orders);

-- the same via LEFT JOIN + NULL check
SELECT c.name FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;</code></pre>
    <p>Typical tasks: customers without orders, products without sales, employees without projects, days without transactions.</p>

    <h3>Checklist before submitting a query</h3>
    <ul>
      <li>✅ Is there an <code>ORDER BY</code> — if order matters?</li>
      <li>✅ What happens to NULLs: <code>COALESCE</code>, <code>IS NULL</code>?</li>
      <li>✅ <code>DISTINCT</code> where unique values are needed?</li>
      <li>✅ Is the period defined unambiguously (<code>&gt;=</code> and <code>&lt;</code> instead of “about”)?</li>
      <li>✅ Do the partial sums add up to the overall metric (cross-check)?</li>
      <li>✅ No extra rows from many-to-many JOINs (check <code>COUNT(*)</code> before and after)?</li>
    </ul>
  `;
EN_CONTENT.examples.l10 = ['Funnel by unique users', 'Conversion view → purchase', 'Anti-join: customers without orders', 'Average order value by status', 'How many events of each type', 'Share of delivered orders, %'];
EN_CONTENT.tasks.l10 = [
  { intro: 'Build the <b>site funnel</b>: how many unique users (<code>users</code>) at each step <code>view → cart → checkout → purchase</code>. Columns: <code>event_type</code>, <code>users</code>. Sort rows <b>in funnel-step order</b> (view, cart, checkout, purchase — not alphabetically and not by count).',
    starter: "SELECT event_type,\n       -- COUNT(DISTINCT user_id) AS users\nFROM user_events\nGROUP BY event_type\nORDER BY -- funnel step order\n;",
    hint: "You can sort by an expression: ORDER BY CASE event_type WHEN 'view' THEN 1 ... END. Unique users — COUNT(DISTINCT user_id)." }
];
EN_CONTENT.quiz.l10 = [
  { q: 'Why COUNT(DISTINCT user_id) in a funnel?', options: ['For speed', 'A user with many events is counted once', 'To drop NULL', 'DISTINCT is always required in GROUP BY'], explain: 'The “users” metric is about people, not events: unique ids are needed.' },
  { q: 'What does WHERE id NOT IN (SELECT ...) return?', options: ['Only matches', 'Rows absent from the subquery (an anti-join)', 'All rows', 'An error if the subquery is empty'], explain: 'NOT IN is a classic anti-join. Caution: a single NULL in the subquery breaks NOT IN — NOT EXISTS is safer.' },
  { q: 'Why 100.0 * buyers / viewers instead of 100 * buyers / viewers?', options: ['No difference', '100.0 makes the division fractional, otherwise integer division may apply', 'It is faster', 'An SQL standard requirement'], explain: 'With integer types 100*b/v may drop the fractional part (depending on types). 100.0 guarantees fractional division.' },
  { q: 'What does an analyst do FIRST when asked to “compute revenue”?', options: ['Immediately writes SELECT', 'Clarifies the metric definition, period and grain', 'Creates an index', 'Does SELECT *'], explain: '90% of report errors are different interpretations of “revenue” and the period, not syntax.' }
];
EN_CONTENT.theory.l11 = `
    <h3>Plan vs actual</h3>
    <p><b>Plan</b> — how much work must be done, stored in <code>plan_qty</code>. <b>Actual</b> — how much was actually done, stored in <code>fact_qty</code>. The unit of measure is in <code>unit</code>.</p>
    <p><b>Completion percentage</b> is computed as <code>100.0 * fact_qty / plan_qty</code>. The <code>100.0</code> multiplier ensures a fractional value, and <code>ROUND(..., 1)</code> keeps one decimal place.</p>
    <p><b>Lag</b> in quantity is <code>plan_qty - fact_qty</code>. If actual is below plan, the work needs attention.</p>

    <h3>Payment share</h3>
    <p>Payments are stored separately in the <code>payments</code> table. The payment share for an object is the sum of payments divided by the sum of actual work amounts:</p>
    <pre><code>100.0 * SUM(payments.amount) / SUM(works.fact_amount)</code></pre>
    <p>If there are no payments, the payment sum is zero. For objects without payments use <code>LEFT JOIN</code> or separate CTEs so the object does not disappear from the result.</p>

    <h3>The “Construction” database</h3>
    <p>It has three tables: <code>objects</code> — construction objects, <code>works</code> — works with plan and actual, <code>payments</code> — payments per object. This lesson opens on this database automatically; in the sandbox you can switch between “Academy” and “Construction”.</p>
    <div class="note">📅 The example of overdue works uses the reference date <code>2026-12-25</code>, so the result does not depend on the day you run it.</div>
  `;
EN_CONTENT.examples.l11 = ['Overdue works (as of 25.12.2026)', 'Objects where actual is below plan', 'Top contractors by actual amount', 'Payment share by object', 'Works without done_date'];
EN_CONTENT.tasks.l11 = [
  { intro: 'For each work where actual is less than plan, list <code>object_name</code>, <code>work_type</code>, <code>completion_pct</code> (completion percentage with one decimal) and <code>lag_qty</code> (plan_qty − fact_qty). Sort by <code>lag_qty</code> descending, ties by <code>work_type</code> ascending.',
    starter: null,
    hint: 'Percentage: ROUND(100.0 * fact_qty / plan_qty, 1). Lag: plan_qty - fact_qty. For a stable order add a secondary ORDER BY work_type ASC.' }
];
EN_CONTENT.theory.cheat = `
    <h3>SELECT execution order (memorize it)</h3>
    <pre><code>5. SELECT   — which columns/computations
6. FROM     — where rows come from (+ JOIN)
1. WHERE    — row filter before grouping
2. GROUP BY — grouping
3. HAVING   — filter on aggregates
4. ORDER BY — sorting the result
7. LIMIT    — row limiting</code></pre>
    <p><small>The numbers are the real execution order; SELECT is written first but runs almost last. That is why you cannot use a SELECT alias in WHERE (in the standard), but you can in ORDER BY.</small></p>

    <h3>JOINs in one picture</h3>
    <pre><code>INNER JOIN   : intersection only          A ∩ B
LEFT JOIN    : everything from A + matches  A ∪ (A ∩ B)
RIGHT JOIN   : everything from B + matches  B ∪ (A ∩ B)
FULL JOIN    : everything from both         A ∪ B
CROSS JOIN   : cartesian product            A × B
SELF JOIN    : a table joined to itself (manager, hierarchy)</code></pre>

    <h3>Query templates</h3>
    <div class="table-wrap"><table>
      <tr><th>Task</th><th>Template</th></tr>
      <tr><td>Aggregate by groups</td><td><code>SELECT g, COUNT(*), SUM(x) FROM t GROUP BY g HAVING ...</code></td></tr>
      <tr><td>Top-N in a group</td><td><code>ROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC) ≤ N</code></td></tr>
      <tr><td>Running total</td><td><code>SUM(x) OVER (PARTITION BY g ORDER BY d)</code></td></tr>
      <tr><td>Δ vs previous period</td><td><code>x - LAG(x) OVER (ORDER BY d)</code></td></tr>
      <tr><td>Share of the total</td><td><code>100.0 * x / SUM(x) OVER ()</code></td></tr>
      <tr><td>Customer's first order</td><td><code>ROW_NUMBER() OVER (PARTITION BY customer ORDER BY date) = 1</code></td></tr>
      <tr><td>Duplicates</td><td><code>GROUP BY id HAVING COUNT(*) &gt; 1</code> or a window</td></tr>
      <tr><td>“Who is missing”</td><td><code>NOT EXISTS / LEFT JOIN ... WHERE b.id IS NULL</code></td></tr>
      <tr><td>Average over a subgroup</td><td><code>AVG(x) OVER (PARTITION BY g)</code> next to the row</td></tr>
    </table></div>

    <h3>Operators and functions</h3>
    <div class="table-wrap"><table>
      <tr><th>Area</th><th>Palette</th></tr>
      <tr><td>Filters</td><td><code>=, &lt;&gt;, &lt;, &gt;, BETWEEN, IN, LIKE, IS NULL, AND/OR/NOT</code></td></tr>
      <tr><td>Aggregates</td><td><code>COUNT, SUM, AVG, MIN, MAX</code></td></tr>
      <tr><td>Windows</td><td><code>ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, SUM/AVG OVER</code></td></tr>
      <tr><td>Logic</td><td><code>CASE WHEN ... THEN ... ELSE ... END</code></td></tr>
      <tr><td>Numbers</td><td><code>ROUND(x, n), ABS(x), CAST(x AS INTEGER), x % y</code></td></tr>
      <tr><td>Text</td><td><code>LENGTH, UPPER, LOWER, TRIM, SUBSTR(s, start, len), REPLACE, ||</code></td></tr>
      <tr><td>Patterns</td><td><code>GLOB ('LLC*')</code>; SQLite has no <code>REGEXP</code> (PostgreSQL — <code>~</code>, MySQL — <code>REGEXP</code>)</td></tr>
      <tr><td>Sets</td><td><code>UNION, UNION ALL, INTERSECT, EXCEPT</code></td></tr>
      <tr><td>DML</td><td><code>INSERT INTO t (...) VALUES (...); UPDATE t SET ... WHERE ...; DELETE FROM t WHERE ...</code></td></tr>
      <tr><td>DDL</td><td><code>CREATE TABLE, ALTER TABLE ... ADD COLUMN, DROP TABLE, CREATE [TEMP] VIEW, CREATE INDEX ... ON t(col), DROP INDEX</code></td></tr>
      <tr><td>Keys and relations</td><td><code>PRIMARY KEY, FOREIGN KEY</code>; 1:N — FK in the child table; M:N — via a junction table (<code>order_items</code>)</td></tr>
      <tr><td>Normalization</td><td>1NF — atomic; 2NF — no partial dependency; 3NF — no transitive dependency</td></tr>
      <tr><td>Pagination</td><td><code>LIMIT n OFFSET m</code></td></tr>
      <tr><td>Dates (SQLite)</td><td><code>date(), datetime(), strftime('%Y-%m', d), date(d, '+7 days')</code></td></tr>
      <tr><td>Cleaning</td><td><code>COALESCE, NULLIF, TRIM, CAST</code></td></tr>
    </table></div>

    <h3>Set operations</h3>
    <p><code>UNION</code> combines results and removes duplicates, <code>UNION ALL</code> keeps all rows. <code>INTERSECT</code> keeps common rows, <code>EXCEPT</code> — rows of the first query without the second; column counts must match.</p>

    <h3>DDL and DML</h3>
    <p><b>DML</b> changes data:</p>
    <pre><code>INSERT INTO t (col1, col2) VALUES (1, 'a');
UPDATE t SET col1 = 2 WHERE id = 1;
DELETE FROM t WHERE id = 1;</code></pre>
    <p><b>DDL</b> changes database structure:</p>
    <pre><code>CREATE TABLE t (id INTEGER PRIMARY KEY, col1 TEXT);
ALTER TABLE t ADD COLUMN col2 TEXT;
DROP TABLE t;
CREATE VIEW v AS SELECT ...;
CREATE TEMP VIEW tv AS SELECT ...;
CREATE INDEX idx ON t(col1);
DROP INDEX idx;</code></pre>

    <h3>Keys and relations</h3>
    <p><code>PRIMARY KEY</code> uniquely identifies a row, <code>FOREIGN KEY</code> references a key of another table.</p>
    <ul>
      <li><code>1:N</code> — the foreign key (<code>FK</code>) lives in the child table;</li>
      <li><code>M:N</code> — via a junction table, e.g. <code>order_items</code>.</li>
    </ul>

    <h3>Normalization</h3>
    <ul>
      <li><code>1NF</code> — atomic values, no repeating groups;</li>
      <li><code>2NF</code> — no partial dependency on a composite key;</li>
      <li><code>3NF</code> — no transitive dependency.</li>
    </ul>

    <h3>Dialect comparison</h3>
    <div class="table-wrap"><table>
      <tr><th>Task</th><th>SQLite</th><th>PostgreSQL</th><th>BigQuery</th><th>MySQL</th></tr>
      <tr><td>LIMIT</td><td><code>LIMIT n</code></td><td><code>LIMIT n</code></td><td><code>LIMIT n</code></td><td><code>LIMIT n</code></td></tr>
      <tr><td>Strings</td><td><code>'text'</code></td><td><code>'text'</code> / E'...'</td><td><code>'text'</code></td><td><code>'text'</code></td></tr>
      <tr><td>Month</td><td><code>strftime('%Y-%m', d)</code></td><td><code>DATE_TRUNC('month', d)</code></td><td><code>DATE_TRUNC(d, MONTH)</code></td><td><code>DATE_FORMAT(d, '%Y-%m')</code></td></tr>
      <tr><td>Boolean</td><td>0/1</td><td><code>TRUE/FALSE</code></td><td><code>TRUE/FALSE</code></td><td><code>TRUE/FALSE</code></td></tr>
      <tr><td>Concatenation</td><td><code>a || b</code></td><td><code>a || b</code></td><td><code>CONCAT(a, b)</code></td><td><code>CONCAT(a, b)</code></td></tr>
      <tr><td>Intermediate results</td><td>WITH</td><td>WITH</td><td>WITH</td><td>WITH (8.0+)</td></tr>
      <tr><td>REGEXP</td><td>none (GLOB)</td><td><code>~</code></td><td><code>REGEXP_CONTAINS</code></td><td><code>REGEXP</code></td></tr>
    </table></div>
  `;
EN_CONTENT.theory.interview = `
    <h3>Frequent questions — answer out loud, then open</h3>

    <details><summary><b>1. How is INNER JOIN different from LEFT JOIN?</b></summary>
      <p>INNER returns only rows with a match in both tables. LEFT returns all rows of the left table, and where there is no match the right-side columns are NULL. In practice: “all customers” (including those who never bought) is LEFT + COALESCE.</p></details>

    <details><summary><b>2. How is WHERE different from HAVING?</b></summary>
      <p>WHERE filters rows <b>before</b> GROUP BY, so aggregates (COUNT(*) etc.) cannot be used there. HAVING filters already grouped results: HAVING COUNT(*) &gt; 5.</p></details>

    <details><summary><b>3. What happens with WHERE col = NULL?</b></summary>
      <p>It finds nothing: comparison with NULL yields unknown. Use <code>col IS NULL</code>. And remember: NULL is not equal even to itself, COUNT(col) does not count NULL, and COALESCE(col, 0) substitutes a default value.</p></details>

    <details><summary><b>4. RANK vs DENSE_RANK vs ROW_NUMBER?</b></summary>
      <p>ROW_NUMBER — unique numbers 1,2,3 (equal values get different ones). RANK — equal ranks with a gap: 1,1,3. DENSE_RANK — no gaps: 1,1,2. In interviews you are usually asked to explain the difference and give an example: “a leaderboard position accounting for ties”.</p></details>

    <details><summary><b>5. How is a window function different from GROUP BY?</b></summary>
      <p>GROUP BY collapses rows: one row per group. A window function computes but keeps all rows — the value is added next to every record (rank, running total, previous-period value).</p></details>

    <details><summary><b>6. How do you find duplicates?</b></summary>
      <pre><code>SELECT email, COUNT(*) AS cnt
FROM users
GROUP BY email
HAVING COUNT(*) &gt; 1;</code></pre>
      <p>Or via a window: <code>ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)</code> and keep rn &gt; 1 (to delete extras, keeping the first).</p></details>

    <details><summary><b>7. How do you get the top-3 products by revenue in each category?</b></summary>
      <pre><code>WITH rev AS (
  SELECT p.category, p.name,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM products p
  JOIN order_items oi ON oi.product_id = p.id
  GROUP BY p.category, p.name
)
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC) AS rn
  FROM rev
) t
WHERE rn &lt;= 3;</code></pre></details>

    <details><summary><b>8. What is an ACID transaction?</b></summary>
      <p>ACID: Atomicity (all or nothing), Consistency (the database stays in a valid state), Isolation (parallel transactions don't interfere), Durability (committed means saved). An analyst needs to understand BEGIN/COMMIT/ROLLBACK and why reading “incomplete” data by another query is dangerous.</p></details>

    <details><summary><b>9. What is an index and when does it help?</b></summary>
      <p>An index is a structure (usually a B-tree) for fast lookup by a column: WHERE, JOIN, ORDER BY on an indexed column. Downside: it slows down INSERT/UPDATE and takes memory. The analyst-level answer: indexes on filter and JOIN keys; columnar data warehouses do indexes differently.</p></details>

    <details><summary><b>10. A BIG query “hung” — what do you do?</b></summary>
      <p>EXPLAIN/EXPLAIN ANALYZE → look at the plan: full scan? mismatched types preventing index use? cartesian join? Then: narrow the period, drop SELECT *, check JOIN conditions, rewrite a subquery as a CTE, cache intermediate results.</p></details>

    <details><summary><b>11. How does analytics work in BigQuery differ from PostgreSQL?</b></summary>
      <p>BigQuery is a columnar data warehouse: no transactions or indexes in the familiar sense, cost = volume of scanned data (not SELECT *!), its own date functions and window functions differ in frame syntax. The syntax is close to the standard, but the functions are Google's.</p></details>

    <details><summary><b>12. Tell me about a complex query / project of yours</b></summary>
      <p>The formula: business task → data and constraints → what I computed (metric, grain) → pitfalls (NULLs, duplicates, time zones) → result and how it is used. Prepare specifics: periods, volumes, tools (SQL, Excel/BI, Python if any).</p></details>

    <details><summary><b>13. What is normalization? Which normal forms do you know?</b></summary>
      <p>Normalization removes redundancy and anomalies: <code>1NF</code> — atomic values, no repeating groups; <code>2NF</code> — no partial dependency on a composite key; <code>3NF</code> — non-key fields depend only on the key (no transitive dependencies); further — <code>BCNF</code>. Analytical marts are often deliberately denormalized — for read speed.</p></details>

    <details><summary><b>14. How is PRIMARY KEY different from FOREIGN KEY?</b></summary>
      <p><code>PK</code> uniquely identifies a row and cannot be <code>NULL</code>; <code>FK</code> references a <code>PK</code> of another table and maintains referential integrity. In <code>orders</code>: <code>id</code> is the <code>PK</code>, <code>customer_id</code> is an <code>FK</code> to <code>customers.id</code>.</p></details>

    <details><summary><b>15. What is an ER model (ERD) and why does an analyst need it?</b></summary>
      <p>An entity–relationship schema: tables, keys, relations <code>1:1</code> / <code>1:N</code> / <code>M:N</code>. It helps you join tables correctly and avoid duplicates in <code>JOIN</code>.</p></details>

    <details><summary><b>16. How is a VIEW different from a table?</b></summary>
      <p>A <code>VIEW</code> is a named saved query that stores no data of its own: on access it substitutes the current table data. Plus — it simplifies complex queries and hides structure; minus — it can be slow if a heavy <code>JOIN</code> sits behind it.</p></details>

    <details><summary><b>17. How is UNION different from UNION ALL? What about INTERSECT and EXCEPT?</b></summary>
      <p><code>UNION</code> combines and removes duplicates, <code>UNION ALL</code> keeps all rows (faster). <code>INTERSECT</code> — only common rows, <code>EXCEPT</code> — rows of the first query without the second. Condition: the same number of columns.</p></details>

    <details><summary><b>18. DELETE, TRUNCATE and DROP — what's the difference?</b></summary>
      <p><code>DELETE</code> removes rows (optionally with <code>WHERE</code>, rolled back by a transaction); <code>TRUNCATE</code> quickly empties a whole table (SQLite doesn't have it); <code>DROP</code> deletes the table together with its structure.</p></details>

    <details><summary><b>19. What are LIMIT and OFFSET? How do you print page 3 of 20 rows?</b></summary>
      <p><code>LIMIT</code> — how many rows to take, <code>OFFSET</code> — how many to skip. Page three: <code>ORDER BY ... LIMIT 20 OFFSET 40</code>.</p></details>

    <details><summary><b>20. What does EXPLAIN QUERY PLAN do, and when is an index harmful?</b></summary>
      <p>It shows the plan: <code>SCAN</code> (full iteration) or <code>SEARCH USING INDEX</code>. An index is harmful on small tables and with frequent <code>INSERT/UPDATE/DELETE</code>; it helps in <code>WHERE/JOIN</code> on a highly selective column.</p></details>

    <details><summary><b>21. How is DDL different from DML?</b></summary>
      <p><code>DDL</code> changes structure (<code>CREATE/ALTER/DROP</code>), <code>DML</code> — data (<code>INSERT/UPDATE/DELETE</code>), <code>SELECT</code> is <code>DQL</code>. <code>DML</code> can be rolled back by transactions; <code>DDL</code> cannot in most DBMSs.</p></details>

    <h3>Take-home assignment: the typical set</h3>
    <p>For a junior position they most often ask for 3–5 queries on a “shop/bank/app” schema:</p>
    <ol>
      <li>revenue and orders by month;</li>
      <li>top-N customers/products with a window function;</li>
      <li>average order value, cancellation share, funnel conversion;</li>
      <li>segmentation (CASE) or first-order cohort;</li>
      <li>the “who is missing” anti-join.</li>
    </ol>
    <p>You have already solved all five types in lessons 1–10. Go through them once more in the “Sandbox” without hints — that is exactly a rehearsal of the take-home task.</p>

    <h3>Interview preparation checklist</h3>
    <ul>
      <li>✅ You go through lessons 1–10 and solve the tasks without hints;</li>
      <li>✅ You remember the SELECT execution order and the WHERE/HAVING difference;</li>
      <li>✅ You can explain RANK/DENSE_RANK/ROW_NUMBER in words and with your fingers;</li>
      <li>✅ You have written 5+ window functions and 3+ CTEs by hand;</li>
      <li>✅ You know your dialect (Postgres/BigQuery) and 2–3 of its date functions;</li>
      <li>✅ You have a project story ready by the formula “task → data → query → conclusion”;</li>
      <li>✅ You understand what an index, EXPLAIN and an ACID transaction are (answers above).</li>
    </ul>
    <div class="note">🎯 Training order: lessons → “Sandbox” with invented questions (“how many orders were there in April?”) → a timed take-home task (40–60 minutes) → the interview.</div>
  `;

/* EN translations: lessons l11set-l15func, sysanalyst, coursemap (fragment) */
EN_CONTENT.theory.l11set = `
    <h3>Why combine results</h3>
    <p>Sometimes you need a single list from two selections: for example customers and employees, wholesale and retail cities. Set operators combine the results of two <code>SELECT</code>s without changing the source tables.</p>

    <h3>UNION and UNION ALL</h3>
    <p>Each <code>SELECT</code> must have the same number of columns and compatible types. Result column names come from the first <code>SELECT</code>. <code>ORDER BY</code> is written once at the end and applies to the whole combination.</p>
    <p><code>UNION</code> removes duplicates, while <code>UNION ALL</code> keeps all rows, including repeats, and works faster.</p>
    <pre><code>SELECT name FROM customers
UNION ALL
SELECT name FROM employees
ORDER BY name;</code></pre>

    <h3>INTERSECT and EXCEPT</h3>
    <p><code>INTERSECT</code> returns rows present in both results. <code>EXCEPT</code> returns rows of the first query that are not in the second.</p>
    <p>MySQL lacks these operators before version 8.0.31 — there they are replaced via <code>JOIN</code> or <code>EXISTS</code>.</p>

    <h3>How many rows in a combination</h3>
    <p>A combination result can be counted as a derived table:</p>
    <pre><code>SELECT COUNT(*)
FROM (SELECT ... UNION SELECT ...) AS t;</code></pre>
  `;
EN_CONTENT.examples.l11set = ['Customers and employees in one list (UNION)', 'UNION ALL does not remove duplicates', 'Cities with both wholesale and retail (INTERSECT)', 'Cities with wholesale but no retail (EXCEPT)', 'All customer cities without duplicates (UNION)', 'Duplicates in UNION ALL'];
EN_CONTENT.tasks.l11set = [
  { intro: 'Find cities that have both wholesale and retail customers. List one column, <code>city</code>, in alphabetical order. Use <code>INTERSECT</code>.',
    starter: "SELECT city FROM customers WHERE segment = 'Опт'\n-- add INTERSECT and the second selection\n\nORDER BY city;",
    hint: 'INTERSECT goes between two SELECTs with the same number of columns. ORDER BY — once, at the end.' }
];
EN_CONTENT.quiz.l11set = [
  { q: 'How is UNION different from UNION ALL?', options: ['UNION removes duplicates, UNION ALL keeps all rows', 'UNION is faster', 'UNION ALL sorts the result', 'No difference'], explain: 'UNION compares rows and removes duplicates; UNION ALL simply glues results together and is therefore faster.' },
  { q: 'How many columns must each SELECT have for UNION?', options: ['Any number', 'The same in both queries', 'Only one', 'Two'], explain: 'UNION requires the same number of columns and compatible types.' },
  { q: 'Where does ORDER BY go in a combination?', options: ['In every SELECT', 'Once at the end — it sorts the whole result', 'ORDER BY does not work with UNION', 'In the first SELECT'], explain: 'ORDER BY is written once after the last SELECT and sorts the entire combination.' },
  { q: 'What does INTERSECT return?', options: ['All rows of both queries', 'Rows present in both results', 'Rows of the first query absent from the second', 'Only unique rows of the first query'], explain: 'INTERSECT keeps common rows; EXCEPT — rows of the first query without the second.' }
];
EN_CONTENT.theory.l12dml = `
    <h3>DDL, DML, DQL</h3>
    <p><b>DDL</b> — <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code> — changes the database structure. <b>DML</b> — <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code> — changes data. <b>DQL</b> — <code>SELECT</code> — reads data. <b>TCL</b> — <code>COMMIT</code> and <code>ROLLBACK</code> — commits or cancels transaction changes.</p>

    <h3>CREATE TABLE</h3>
    <p>SQLite uses the types <code>INTEGER</code>, <code>TEXT</code> and <code>REAL</code>. <code>PRIMARY KEY</code> defines a unique identifier, <code>NOT NULL</code> forbids empty values, <code>DEFAULT</code> sets a default value.</p>
    <pre><code>CREATE TABLE audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  note TEXT NOT NULL,
  done INTEGER DEFAULT 0
);</code></pre>
    <p><code>AUTOINCREMENT</code> in SQLite is possible only for <code>INTEGER PRIMARY KEY AUTOINCREMENT</code>.</p>

    <h3>INSERT</h3>
    <p><code>INSERT INTO t (cols) VALUES (...), (...);</code> adds several rows. <code>INSERT INTO t SELECT ...</code> copies a query result into a table.</p>
    <pre><code>INSERT INTO audit (id, note) VALUES (1, 'first'), (2, 'second');
INSERT INTO audit (note) SELECT name FROM customers;</code></pre>

    <h3>UPDATE</h3>
    <p><code>UPDATE t SET col = value WHERE ...;</code> changes only rows matching the condition. Without <code>WHERE</code>, <b>ALL rows</b> change. Rule: first a <code>SELECT</code> with the same <code>WHERE</code>, then the <code>UPDATE</code>.</p>
    <pre><code>SELECT * FROM audit WHERE id = 1;
UPDATE audit SET note = 'changed' WHERE id = 1;</code></pre>

    <h3>DELETE and DROP</h3>
    <p><code>DELETE FROM t WHERE ...</code> deletes rows; without <code>WHERE</code> — all rows. <code>DROP TABLE</code> deletes the table entirely, structure included. SQLite has no <code>TRUNCATE</code>. <code>ALTER TABLE ... ADD COLUMN</code> adds a column.</p>
    <pre><code>DELETE FROM audit WHERE id = 2;
ALTER TABLE audit ADD COLUMN done INTEGER DEFAULT 0;
DROP TABLE audit;</code></pre>

    <h3>Transactions</h3>
    <p><code>BEGIN</code> starts a transaction, <code>COMMIT</code> commits the changes, <code>ROLLBACK</code> cancels them.</p>
    <pre><code>BEGIN;
UPDATE audit SET note = 'test' WHERE id = 1;
ROLLBACK;</code></pre>

    <h3>In this tutorial</h3>
    <p>Examples work with temporary tables via <code>CREATE TEMP TABLE</code>. Changes to the main learning database can be undone with the <b>"Reset database"</b> button in the sandbox.</p>
  `;
EN_CONTENT.examples.l12dml = ['CREATE TEMP TABLE + INSERT', 'UPDATE with a condition', 'DELETE with a condition', 'CREATE TABLE AS SELECT: a copy filtered by a condition', 'ALTER TABLE: add a column'];
EN_CONTENT.tasks.l12dml = [
  { intro: 'Create a temporary table <code>temp.vip</code> with a single <code>name</code> column, fill it with the names of wholesale-segment customers via <code>INSERT ... SELECT</code>, and list all rows: one <code>name</code> column, in alphabetical order. Start with <code>DROP TABLE IF EXISTS temp.vip;</code>.',
    starter: "DROP TABLE IF EXISTS temp.vip;\nCREATE TEMP TABLE vip (\n  name TEXT\n);\n-- INSERT INTO vip (name) SELECT ...\n\n-- SELECT name FROM vip ORDER BY name;",
    hint: "INSERT INTO vip (name) SELECT name FROM customers WHERE segment = 'Опт'; then SELECT name FROM vip ORDER BY name;" }
];
EN_CONTENT.quiz.l12dml = [
  { q: 'Which operator belongs to DDL?', options: ['INSERT', 'UPDATE', 'CREATE TABLE', 'SELECT'], explain: 'DDL changes structure: CREATE, ALTER, DROP.' },
  { q: 'What will DELETE FROM orders; without WHERE do?', options: ['Delete one row', 'Delete all rows of the table', 'A syntax error', 'Delete the table'], explain: 'DELETE without WHERE deletes all rows; that is why you first check with a SELECT using the same condition.' },
  { q: 'How is DROP TABLE different from DELETE FROM?', options: ['No difference', 'DROP deletes the whole table — structure and data; DELETE — only rows', 'DELETE deletes the table, DROP — rows', 'DROP works only with VIEWs'], explain: 'DROP TABLE erases the table and its structure; DELETE removes rows, the table remains.' },
  { q: 'How do you avoid losing data with UPDATE?', options: ['UPDATE without WHERE', 'First run a SELECT with the same WHERE, then UPDATE ... WHERE ...', 'Always use DELETE', 'Run UPDATE twice'], explain: 'UPDATE without WHERE changes all rows — the habit of checking the selection with the same condition saves data.' }
];
EN_CONTENT.theory.l13erd = `
    <h3>Why a data model</h3>
    <p>A data model shows which tables the database holds and how they relate. Storing everything in one table creates duplicates and anomalies: the same customer value has to be changed in many rows, and part of the data may stay stale.</p>

    <h3>Keys</h3>
    <ul>
      <li><b>PRIMARY KEY</b> — the primary key, uniquely identifies a row;</li>
      <li><b>FOREIGN KEY</b> — a foreign key, references the key of a parent table;</li>
      <li><b>composite key</b> — several columns together uniquely identify a row;</li>
      <li><b>surrogate id</b> — an artificial identifier, while a <b>natural key</b> is existing data, e.g. a document number.</li>
    </ul>

    <h3>Relations</h3>
    <p>A <b>1:1</b> relation links one row to one, <b>1:N</b> — one to many, <b>M:N</b> — many to many and usually requires a junction table.</p>
    <ul>
      <li><code>customers 1:N orders</code>;</li>
      <li><code>orders 1:N order_items</code>;</li>
      <li><code>products 1:N order_items</code>;</li>
      <li><code>departments 1:N employees</code>;</li>
      <li><code>employees.manager_id → employees.id</code> — a self-relation.</li>
    </ul>
    <p>The M:N “orders ↔ products” relation is implemented via the junction table <code>order_items</code>: each of its rows links one order and one product.</p>

    <h3>ER diagram of “Academy”</h3>
    <div class="table-wrap"><table>
      <tr><th>From</th><th>To</th><th>Relation type</th></tr>
      <tr><td>customers</td><td>orders</td><td>1:N</td></tr>
      <tr><td>orders</td><td>order_items</td><td>1:N</td></tr>
      <tr><td>products</td><td>order_items</td><td>1:N</td></tr>
      <tr><td>departments</td><td>employees</td><td>1:N</td></tr>
      <tr><td>employees</td><td>employees</td><td>1:N (manager_id)</td></tr>
    </table></div>

    <h3>Normalization</h3>
    <ul>
      <li><b>1NF</b> — atomic values and no repeating groups;</li>
      <li><b>2NF</b> — no partial dependency on a composite key;</li>
      <li><b>3NF</b> — no transitive dependencies: in <code>orders</code> store only <code>customer_id</code>, not the customer's name and city;</li>
      <li><b>BCNF</b> — a strengthening of 3NF: every determinant must be a superkey.</li>
    </ul>
    <p>A bad orders table might look like this: <code>(number, customer name, city, product, qty)</code>. It is better split into <code>customers</code>, <code>orders</code>, <code>products</code> and <code>order_items</code>, keeping only foreign keys in the order.</p>
    <div class="note">💡 Analytical marts are often deliberately denormalized — for read speed. That is a conscious decision, not a rejection of normalization in the source database.</div>

    <h3>How this is asked</h3>
    <ul>
      <li>What is normalization and why is 3NF needed?</li>
      <li>What M:N example do you know?</li>
      <li>How is PRIMARY KEY different from FOREIGN KEY?</li>
    </ul>
  `;
EN_CONTENT.examples.l13erd = ['Foreign keys of the orders table (PRAGMA foreign_key_list)', 'Structure of the order_items table (PRAGMA table_info)', 'M:N junction table: order_items → products', 'Relation check: orders without a customer', 'Denormalization: customer data duplicated in every order'];
EN_CONTENT.tasks.l13erd = [
  { intro: 'List the foreign keys of the <code>order_items</code> table: three columns — <code>ref_table</code> (the referenced table), <code>fk_column</code> (the column in order_items) and <code>ref_column</code> (the column in the parent table). Use the table-valued function <code>pragma_foreign_key_list(\'order_items\')</code>. Sort by ref_table.',
    starter: "SELECT \"table\" AS ref_table,\n       \"from\" AS fk_column,\n       \"to\" AS ref_column\nFROM pragma_foreign_key_list('order_items')\n-- add sorting\n;",
    hint: 'The PRAGMA result column names are "table", "from", "to"; in double quotes because from is a keyword. Sorting: ORDER BY ref_table.' }
];
EN_CONTENT.quiz.l13erd = [
  { q: 'What is a primary key (PRIMARY KEY)?', options: ['A column or set of columns uniquely identifying a row', 'A column referencing another table', 'Any text column', 'An index for sorting'], explain: 'A PRIMARY KEY uniquely identifies a row, while a FOREIGN KEY references a parent table’s key.' },
  { q: 'How is the M:N relation between orders and products implemented in “Academy”?', options: ['With a single column in orders', 'Via the junction table order_items', 'Through employees', 'With a foreign key in products'], explain: 'Each order_items row links one order and one product — a classic M:N junction table.' },
  { q: 'What does third normal form (3NF) require?', options: ['Atomic values in every column', 'No transitive dependencies: non-key columns depend only on the key', 'One column in the table', 'A mandatory surrogate key'], explain: '1NF — atomicity, 2NF — no partial dependency, 3NF — non-key fields do not depend on each other.' },
  { q: 'Why does orders store customer_id instead of the customer name and city?', options: ['It makes the query shorter', 'To avoid duplicating customer data and contradictions when it changes', 'To have more columns', 'It is an SQLite requirement'], explain: 'customer_id eliminates duplication of customer data and contradictions when it changes.' }
];
EN_CONTENT.theory.l14view = `
    <h3>VIEW — a saved query</h3>
    <p>A <b>VIEW</b> is a saved query name. It is handy when you need to reuse a complex SELECT, hide table structure, or restrict access to individual fields.</p>
    <pre><code>CREATE VIEW name AS SELECT ...;
SELECT * FROM name;
DROP VIEW name;</code></pre>
    <p>A VIEW stores no data of its own: on access the database substitutes the current data from the source tables. So after data changes, the view result is always up to date without a separate refresh.</p>
    <p>For the sandbox use a temporary view: <code>CREATE TEMP VIEW name AS SELECT ...;</code>. It exists only in the current connection and does not pollute the main schema.</p>

    <h3>Index — a table's table of contents</h3>
    <p>An index is like a book's table of contents: the database can find the needed rows faster without scanning the whole table.</p>
    <pre><code>CREATE INDEX idx ON table(col);
DROP INDEX idx;</code></pre>
    <ul>
      <li>A unique index is created with <code>CREATE UNIQUE INDEX</code> and additionally requires unique values.</li>
      <li>A composite index includes several columns; column order matters.</li>
      <li><code>PRIMARY KEY</code> is indexed automatically.</li>
    </ul>
    <p>An index speeds up <code>WHERE</code>, <code>JOIN</code> and <code>ORDER BY</code> on indexed columns. Downsides — extra disk space and slower <code>INSERT</code>, <code>UPDATE</code> and <code>DELETE</code>, because the index must be updated together with the data.</p>

    <h3>EXPLAIN QUERY PLAN</h3>
    <p><code>EXPLAIN QUERY PLAN</code> shows the query execution plan. <code>SCAN</code> means a table scan, and <code>SEARCH ... USING INDEX</code> means a lookup through an index.</p>
    <pre><code>EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 5;</code></pre>
    <p>To check whether an index worked, compare the plan before and after creating it: the plan should show <code>SEARCH</code> with the index name.</p>

    <h3>When an index is not needed or harmful</h3>
    <ul>
      <li>Small tables: a scan may be cheaper than maintaining an index.</li>
      <li>Frequent writes: every <code>INSERT</code>, <code>UPDATE</code> and <code>DELETE</code> requires updating the index.</li>
      <li>Low selectivity: if the indexed column has few distinct values, the lookup may give no advantage.</li>
    </ul>
    <div class="note">ℹ️ The index from example 4 is created in the main learning database and lives until the “Reset database” button; example 5 drops it back.</div>
  `;
EN_CONTENT.examples.l14view = ['VIEW: summary by order status', 'VIEW over a JOIN: customers and their order totals', 'EXPLAIN QUERY PLAN before the index: SCAN orders', 'Create an index and check the plan: SEARCH', 'Drop the index'];
EN_CONTENT.tasks.l14view = [
  { intro: 'Create a temporary view (VIEW) <code>v_top</code> with columns <code>name</code> and <code>spent</code> — the customer name and the sum of their orders (0 for customers without orders). Then list from it customers with <code>spent &gt; 100000</code>, by spent descending. Result columns: name, spent.',
    starter: "DROP VIEW IF EXISTS temp.v_top;\nCREATE TEMP VIEW v_top AS\n  SELECT c.name AS name, -- add the order total\n         0 AS spent\n  FROM customers c\n-- JOIN and GROUP BY\n;\n\nSELECT name, spent FROM v_top WHERE spent > 100000 ORDER BY spent DESC;",
    hint: 'Inside the VIEW: LEFT JOIN orders, GROUP BY c.id, COALESCE(SUM(o.total), 0) — so customers without orders get 0. Then a regular SELECT ... WHERE spent > 100000 ORDER BY spent DESC.' }
];
EN_CONTENT.quiz.l14view = [
  { q: 'Does a VIEW store its own data?', options: ['Yes, a copy of the tables', 'No, it is a saved query — data is taken from tables on access', 'Read-only', 'Only indexes'], explain: 'A VIEW is a saved query: data is taken from the source tables on every access.' },
  { q: 'What does an index speed up?', options: ['Every query', 'Lookup, join and sorting on indexed columns', 'Row insertion', 'Database size'], explain: 'An index helps lookup, JOIN and sorting on its columns, but does not speed up every query.' },
  { q: 'When is an index likely harmful?', options: ['A large table with frequent lookups by the column', 'A small table or frequent writes (INSERT/UPDATE/DELETE)', 'Sorting by the column', 'JOIN on the column'], explain: 'Every table change requires updating the index too; on small tables a scan is cheaper.' },
  { q: 'What does EXPLAIN QUERY PLAN show?', options: ['How many rows are in the table', 'The execution plan: SCAN (scan) or SEARCH USING INDEX', 'A list of users', 'Syntax errors'], explain: 'EXPLAIN QUERY PLAN shows the SQLite plan: SCAN — a scan, SEARCH USING INDEX — a lookup via an index.' }
];
EN_CONTENT.theory.l15func = `
    <h3>Numeric functions</h3>
    <p><code>ROUND(x, n)</code> rounds a number to <code>n</code> decimals, <code>ABS(x)</code> returns the absolute value, and <code>CAST(x AS INTEGER)</code> converts a value to an integer. The remainder of division is obtained via <code>x % y</code>.</p>
    <pre><code>SELECT ROUND(3.14159, 2), ABS(-5), CAST(7.9 AS INTEGER);
SELECT 10 % 3;
SELECT 100.0 * a / b;</code></pre>
    <p>For fractional division use a decimal number, e.g. <code>100.0 * a / b</code>: if both operands are integers, the division may be integer division.</p>

    <h3>String functions</h3>
    <p><code>LENGTH</code> counts string length, <code>UPPER</code> and <code>LOWER</code> change case, <code>TRIM</code> removes surrounding spaces. <code>SUBSTR(s, start, len)</code> extracts a substring; character numbering starts at <b>1</b>.</p>
    <p><code>REPLACE</code> replaces a text fragment, <code>INSTR</code> finds a substring position, and <code>||</code> concatenates strings. Formatting uses <code>printf(...)</code> or <code>format(...)</code> — availability depends on the DBMS; SQLite usually uses <code>printf</code>.</p>
    <pre><code>SELECT UPPER(TRIM(name)), SUBSTR(name, 1, 12), INSTR(name, 'LLC');
SELECT 'LLC' || ' ' || 'Company';
SELECT printf('%s: %.2f', name, price);</code></pre>

    <h3>CAST and types</h3>
    <p><code>CAST('123' AS INTEGER)</code> turns text into a number, and <code>CAST(123 AS TEXT)</code> — a number into text. Conversion may lose precision or fail, so check the result.</p>
    <p>Be careful with dates: <code>CAST</code> changes a value's type but does not always parse or reformat a date. In SQLite dates are often stored as text; use date functions and the target DBMS syntax to work with them.</p>

    <h3>IFNULL, COALESCE, NULLIF</h3>
    <ul>
      <li><code>IFNULL(value, fallback)</code> substitutes <code>fallback</code> if <code>value</code> is <code>NULL</code>.</li>
      <li><code>COALESCE(value, fallback, ...)</code> returns the first non-empty value; you have already met it.</li>
      <li><code>NULLIF(a, b)</code> returns <code>NULL</code> if <code>a = b</code>, otherwise returns <code>a</code>.</li>
    </ul>

    <h3>LIMIT and OFFSET</h3>
    <p><code>LIMIT n</code> restricts the result to the first <code>n</code> rows, and <code>OFFSET m</code> skips <code>m</code> rows. For a page of <code>n</code> records use <code>LIMIT n OFFSET (page - 1) * n</code>.</p>
    <pre><code>-- Second page of 5 rows:
SELECT id, name, price
FROM products
ORDER BY price DESC
LIMIT 5 OFFSET 5;</code></pre>

    <h3>LIKE, GLOB and REGEXP</h3>
    <p>In <code>LIKE</code>, <code>%</code> means any sequence of characters, and <code>_</code> exactly one character.</p>
    <p><code>GLOB</code> is an SQLite operator with <code>*</code> and <code>?</code> patterns; it is case-sensitive, e.g. <code>name GLOB 'LLC*'</code>. <code>REGEXP</code> is absent in SQLite by default: in PostgreSQL regular expressions are written with <code>~</code>, and in MySQL <code>REGEXP</code> is used.</p>
  `;
EN_CONTENT.examples.l15func = ['Numbers: average order value, spread, rounding', 'ABS, ROUND, CAST — small examples', 'CAST: from text to number and back', 'Strings: UPPER, TRIM, SUBSTR, REPLACE', 'LIMIT + OFFSET: second page of 5', 'IFNULL and CAST: manager or a dash'];
EN_CONTENT.tasks.l15func = [
  { intro: 'List the 3rd, 4th and 5th largest orders: columns <code>id</code> and <code>total</code>, by total descending.',
    starter: "SELECT id, total\nFROM orders\nORDER BY total DESC\n-- skip the first two orders (LIMIT ... OFFSET ...)\n;",
    hint: 'LIMIT 3 OFFSET 2 — skip 2 rows and take the next 3.' }
];
EN_CONTENT.quiz.l15func = [
  { q: 'What does LIMIT 10 OFFSET 20 return?', options: ['The first 10 rows', 'Rows 11–20', 'Rows 21–30', 'The last 10 rows'], explain: 'OFFSET 20 skips the first 20 rows, so LIMIT 10 returns rows 21–30.' },
  { q: "What does SUBSTR('SQL', 1, 2) return?", options: ['SQ', 'QL', 'SQL', 'S'], explain: 'Numbering starts at 1: from the first character, length 2 → “SQ”.' },
  { q: 'What does ABS(-5) return?', options: ['-5', '5', '0', 'An error'], explain: 'ABS returns the absolute value, so ABS(-5) = 5.' },
  { q: "What does CAST('42' AS INTEGER) + 1 return?", options: ['421', '43', 'An error', '42'], explain: 'CAST turns the text “42” into the number 42; 42 + 1 = 43.' }
];
EN_CONTENT.theory.sysanalyst = `
    <p>The “Systems Analyst” programme includes <b>8 modules</b>, <b>45 academic hours</b> and <b>10 weeks</b>; the pass mark is <b>70%+</b>. For a data analyst this is neighbouring ground: requirements, data models, APIs and events help you understand where data comes from and what is expected of you. The texts below are a short summary in my own words.</p>

    <h3>8 modules → what is useful to a data analyst → where in the portal</h3>
    <div class="table-wrap"><table>
      <tr><th>Module</th><th>Useful for a data analyst</th><th>Where in the portal</th></tr>
      <tr><td>01 The role of business and systems analysts in a team (Agile, Scrum, Kanban; who is responsible for what)</td><td>Understanding the development process</td><td>Glossary below</td></tr>
      <tr><td>02 Requirements (business, user, technical; User Story, Use Case; interviews; priorities)</td><td>The skill of clarifying a task and a metric</td><td><a href="#/lesson/l10">lesson l10</a> + glossary</td></tr>
      <tr><td>03 Scenarios, interface, modelling (user journey, BPMN, UML)</td><td>The user path — the basis of a funnel</td><td><a href="#/lesson/l10">lesson l10</a> + glossary</td></tr>
      <tr><td>04 Databases (relational model, PK/FK, ERD, SQL: selection, filtering, JOIN)</td><td>The core of the profession</td><td><a href="#/lesson/l1">lessons l1–l5</a>, <a href="#/lesson/l13erd">l13erd</a> (new)</td></tr>
      <tr><td>05 APIs and integration (REST vs gRPC, response codes, Swagger, Postman)</td><td>Where to get data from</td><td>Glossary</td></tr>
      <tr><td>06 Asynchrony and events (Kafka, RabbitMQ, delivery failures)</td><td>Events, logs, funnel</td><td><a href="#/lesson/l10">lesson l10</a> + glossary</td></tr>
      <tr><td>07 Architecture (monolith vs microservices, C4)</td><td>Data context in a system</td><td>Glossary</td></tr>
      <tr><td>08 Final project (assemble everything into one document, checklist)</td><td>How to present a case</td><td><a href="#/lesson/portfolio">“About the project” / “Portfolio”</a></td></tr>
    </table></div>

    <h3 id="glossary">Glossary</h3>
    <dl>
      <dt><b>Agile</b></dt><dd>Working in iterations with feedback, which lets you adjust priorities.</dd>
      <dt><b>Scrum</b></dt><dd>An Agile framework with roles, events and sprints for steady team work.</dd>
      <dt><b>Kanban</b></dt><dd>Visualizing the workflow and limiting work in progress to spot bottlenecks faster.</dd>
      <dt><b>User Story</b></dt><dd>A short requirement in the format “as a role, I want an action, so that value”.</dd>
      <dt><b>Use Case</b></dt><dd>A scenario where a user reaches a goal with the help of the system.</dd>
      <dt><b>Requirements spec (ТЗ)</b></dt><dd>A document agreeing the system requirements and acceptance criteria.</dd>
      <dt><b>BPMN</b></dt><dd>A notation for describing business processes and their participants.</dd>
      <dt><b>UML</b></dt><dd>A family of diagrams for modelling a software system.</dd>
      <dt><b>ERD</b></dt><dd>A diagram of entities, attributes and relations between data.</dd>
      <dt><b>REST</b></dt><dd>An architectural style for working with resources over HTTP; JSON is often used.</dd>
      <dt><b>gRPC</b></dt><dd>An RPC framework with binary protobuf and a strict contract, usually over HTTP/2.</dd>
      <dt><b>Swagger/OpenAPI</b></dt><dd>An API contract description, documentation and tooling for working with it.</dd>
      <dt><b>Postman</b></dt><dd>A tool for sending API requests, checking responses and testing integrations.</dd>
      <dt><b>Message broker (Kafka, RabbitMQ)</b></dt><dd>Helps transfer messages asynchronously between services and handle delivery failures.</dd>
      <dt><b>Monolith / microservices</b></dt><dd>A monolith deploys as a single application; microservices — as independent services.</dd>
      <dt><b>C4</b></dt><dd>An architecture notation at four levels: context, containers, components and code.</dd>
      <dt><b>Jira / Confluence</b></dt><dd>Jira helps track tasks, and Confluence — store team documents and knowledge.</dd>
      <dt><b>HTTP response codes</b></dt><dd>200 — success; 201 — created; 400 — bad request; 401 — authorization required; 403 — access denied; 404 — not found; 500 — server error.</dd>
    </dl>

    <h3>What a data analyst does not necessarily need</h3>
    <p><b>BPMN, UML, C4 and PlantUML</b> are strong systems-analyst tools. A data analyst needs SQL, Excel, BI and metric understanding first; diagrams can be learned as needed.</p>

  `;
EN_CONTENT.quiz.sysanalyst = [
  { q: 'A User Story is…', options: ['a short requirement “as a role, I want an action, so that value”', 'a business process diagram', 'an API type', 'a data storage format'], explain: 'A User Story describes a role’s need through an action and value, not a process diagram or API.' },
  { q: 'What is true about REST and gRPC?', options: ['REST is usually HTTP + JSON, gRPC is binary protobuf with a strict contract', 'gRPC works only in a browser', 'REST does not use HTTP', 'They are the same thing'], explain: 'REST usually uses HTTP and JSON, while gRPC uses binary protobuf and a strict contract.' },
  { q: 'Response code 404 means…', options: ['Success', 'Not found', 'Server error', 'No authorization'], explain: 'Code 404 means the requested resource was not found.' },
  { q: 'A message broker (Kafka, RabbitMQ) is needed to…', options: ['store passwords', 'transfer messages asynchronously between services and survive delivery failures', 'replace SQL', 'draw diagrams'], explain: 'A broker helps services exchange messages asynchronously and handle delivery failures.' },
  { q: 'The C4 notation describes…', options: ['architecture at 4 levels: context → containers → components → code', 'a database schema', 'a study plan', 'an API contract'], explain: 'C4 describes architecture at four levels: context, containers, components and code.' }
];
EN_CONTENT.theory.coursemap = `
    <p>The texts of the portal's lessons are written in my own words. Below is a topic map: which topic is reinforced where in the tutorial.</p>

    <h3>Topics → portal lessons</h3>
    <div class="table-wrap"><table>
      <tr><th>Topic</th><th>Where in the portal</th></tr>
      <tr><td>DB, SQL</td><td><code>l1</code></td></tr>
      <tr><td>SELECT, ORDER BY</td><td><code>l2</code></td></tr>
      <tr><td>WHERE, LIKE, NULL</td><td><code>l3</code></td></tr>
      <tr><td>GROUP BY, HAVING, aggregates</td><td><code>l4</code></td></tr>
      <tr><td>JOIN</td><td><code>l5</code></td></tr>
      <tr><td>subqueries</td><td><code>l6</code></td></tr>
      <tr><td>dates and text</td><td><code>l9</code></td></tr>
      <tr><td>UNION/INTERSECT/EXCEPT</td><td><code>l11set</code></td></tr>
      <tr><td>CREATE/INSERT/UPDATE/DELETE/ALTER/DROP</td><td><code>l12dml</code></td></tr>
      <tr><td>design, ER, normalization</td><td><code>l13erd</code></td></tr>
      <tr><td>VIEW, indexes</td><td><code>l14view</code></td></tr>
      <tr><td>numeric/string functions, LIMIT/OFFSET, GLOB</td><td><code>l15func</code></td></tr>
      <tr><td>CTE, recursion, GENERATE_SERIES, catalogs</td><td><code>l16cte</code></td></tr>
      <tr><td>JSON, JSONB, ARRAY</td><td><code>l17json</code></td></tr>
      <tr><td>MATERIALIZED VIEW, indexes, EXPLAIN</td><td><code>l18perf</code></td></tr>
      <tr><td>Final project and data quality</td><td><code>l19project</code></td></tr>
      <tr><td>Systems analyst and product</td><td><code>sysanalyst</code> — <a href="#/lesson/sysanalyst">open</a></td></tr>
      <tr><td>cheat sheet</td><td><code>cheat</code></td></tr>
      <tr><td>questions</td><td><code>interview</code></td></tr>
      <tr><td>tools, books, courses</td><td><code>resources</code></td></tr>
    </table></div>
    <p><b>Dialect differences:</b> the browser trainer runs SQLite. PostgreSQL, DBeaver, MySQL Workbench and MariaDB are described as separate tools; their installation and specific syntax are not emulated.</p>

    <h3>New lessons</h3>
    <ul>
      <li><code>l11set</code> — UNION, INTERSECT, EXCEPT;</li>
      <li><code>l12dml</code> — DDL/DML;</li>
      <li><code>l13erd</code> — design, ER, normalization;</li>
      <li><code>l14view</code> — VIEW, indexes;</li>
      <li><code>l15func</code> — functions, LIMIT/OFFSET;</li>
      <li><code>l16cte</code>, <code>l17json</code>, <code>l18perf</code>, <code>l19project</code> — recursion, JSON, performance, final project;</li>
      <li><code>sqlproject</code> — programme map and PostgreSQL/SQLite differences — <a href="#/lesson/sqlproject">open</a>;</li>
      <li><code>sysanalyst</code> — the “Systems analyst and product” page — <a href="#/lesson/sysanalyst">open</a>.</li>
    </ul>
  `;

/* EN translations: lessons l16cte-l19project, sqlproject (fragment) */
EN_CONTENT.theory.l16cte = `
    <h3>CTE — a named intermediate result</h3>
    <p><code>WITH</code> lets you name an intermediate <code>SELECT</code> and use it further. This simplifies a complex report: each stage can be checked separately.</p>
    <pre><code>WITH delivered AS (
  SELECT customer_id, SUM(total) AS revenue
  FROM orders
  WHERE status = 'delivered'
  GROUP BY customer_id
)
SELECT c.name, d.revenue
FROM delivered d
JOIN customers c ON c.id = d.customer_id;</code></pre>
    <p>A CTE does not necessarily create a separate table: the database may inline the query into the main execution plan. For reusing a large result, a temporary table is sometimes better.</p>

    <h3>Recursive CTE</h3>
    <p>A recursive query consists of an <b>anchor</b> (initial rows), a recursive part, and a stopping condition. Each step adds rows to the result.</p>
    <pre><code>WITH RECURSIVE seq(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM seq WHERE n &lt; 10
)
SELECT n FROM seq;</code></pre>
    <p>In PostgreSQL, sequences are often generated with <code>GENERATE_SERIES</code>. In SQLite the handy portable analogue is a recursive CTE. Always set a stopping condition, otherwise the recursion never ends.</p>

    <h3>Employee hierarchy</h3>
    <p>The <code>employees.manager_id</code> column describes the “employee — manager” link. A recursive CTE unfolds the tree: the root has depth 0, its direct reports depth 1, and so on.</p>
    <pre><code>WITH RECURSIVE reports(id, name, manager_id, depth) AS (
  SELECT id, name, manager_id, 0 FROM employees WHERE id = 1
  UNION ALL
  SELECT e.id, e.name, e.manager_id, r.depth + 1
  FROM employees e
  JOIN reports r ON e.manager_id = r.id
)
SELECT id, name, depth FROM reports;</code></pre>

    <h3>Catalogs and metadata</h3>
    <p>SQLite stores the object list in <code>sqlite_master</code>; <code>PRAGMA table_info</code> shows a table's structure. PostgreSQL uses <code>information_schema</code> and <code>pg_catalog</code> for this. Metadata helps an analyst understand which tables and columns actually exist.</p>
    <div class="note">ℹ️ The examples and tasks of this lesson run in SQLite. PostgreSQL syntax is given for transferring skills to another DBMS.</div>
  `;
EN_CONTENT.examples.l16cte = ['CTE with revenue from delivered orders only', 'Recursive sequence 1–8 and squares', 'Recursive calendar for 2026', 'Reports of employee id = 1 with depth', 'Catalog of main tables and views'];
EN_CONTENT.tasks.l16cte = [
  { intro: 'Using a recursive CTE, list the numbers from 1 to 12. Result: two columns, <code>n</code> and <code>square</code> (the square of the number), by n ascending.',
    starter: 'WITH RECURSIVE seq(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM seq WHERE n < 12\n)\nSELECT n, n AS square\nFROM seq\nORDER BY n;',
    hint: 'The anchor starts at 1, in the recursive part n increases by 1 while n < 12. The second column needs n * n, not n.' }
];
EN_CONTENT.quiz.l16cte = [
  { q: 'What does a recursive CTE consist of?', options: ['Only an anchor', 'An anchor, a recursive part and a stopping condition', 'Only a stopping condition', 'Necessarily four SELECTs'], explain: 'Recursion starts with an anchor, then the recursive part continues until the stopping condition.' },
  { q: 'What replaces GENERATE_SERIES in SQLite?', options: ['CREATE ARRAY', 'MATERIALIZED VIEW', 'A recursive CTE', 'PRAGMA'], explain: 'A sequence can be generated with a recursive CTE with an anchor and a stopping condition.' },
  { q: 'What is a CTE for in a report?', options: ['To unconditionally speed things up', 'To break a complex query into verifiable stages', 'To create an index', 'To replace all JOINs'], explain: 'A named CTE simplifies structure and debugging; real performance depends on the query plan.' },
  { q: 'Where does SQLite store the list of the database main objects?', options: ['information_schema', 'pg_catalog', 'sqlite_master', 'user_events'], explain: 'SQLite uses sqlite_master; information_schema and pg_catalog are typical for PostgreSQL.' }
];
EN_CONTENT.theory.l17json = `
    <h3>JSON — structure inside a string</h3>
    <p>JSON is handy for flexible fields: addresses, settings, tags or nested objects. In SQLite such data is usually stored as <code>TEXT</code> and handled with JSON1 functions.</p>
    <pre><code>SELECT json_extract(payload, '$.city')
FROM customers;</code></pre>
    <p>The <code>json_each</code> function unfolds a JSON array or object into rows. This lets you join array elements to another table via a regular <code>JOIN</code>.</p>

    <h3>JSON and JSONB in PostgreSQL</h3>
    <p><code>JSON</code> stores the source text, <code>JSONB</code> — a binary representation convenient for processing and indexing. Values are extracted with the <code>-&gt;</code> and <code>-&gt;&gt;</code> operators.</p>
    <pre><code>-- PostgreSQL, does not run in SQLite:
SELECT payload -&gt;&gt; 'city' FROM customers;
SELECT * FROM jsonb_array_elements(tags);</code></pre>

    <h3>ARRAY — a separate PostgreSQL type</h3>
    <p>PostgreSQL supports native <code>ARRAY[...]</code> arrays and the <code>unnest</code> function. SQLite has no separate ARRAY type; a JSON array and <code>json_each</code> are often used instead.</p>
    <pre><code>-- PostgreSQL, does not run in SQLite:
SELECT * FROM unnest(ARRAY[1, 2, 3]);</code></pre>
    <div class="note">✅ In the current sql.js build, <code>json</code>, <code>json_extract</code>, <code>json_object</code>, <code>json_each</code> and <code>json_valid</code> are supported. JSON1 availability depends on the SQLite build in other environments.</div>
  `;
EN_CONTENT.examples.l17json = ['Extracting fields of a JSON object', 'Unfolding a JSON array via json_each', 'Building a JSON object from a table row', 'Joining array elements to products', 'Checking JSON validity'];
EN_CONTENT.tasks.l17json = [
  { intro: 'Unfold the JSON array <code>[3,1,4,2]</code> via <code>json_each</code>. List a single column <code>n</code> with the integer elements, in ascending order.',
    starter: "SELECT value AS n\nFROM json_each('[3,1,4,2]')\n-- cast value to INTEGER and add sorting\n;",
    hint: 'json_each returns value; CAST(value AS INTEGER) converts the element, ORDER BY n sorts the result.' }
];
EN_CONTENT.quiz.l17json = [
  { q: 'What does json_each do?', options: ['Creates the customers table', 'Unfolds a JSON array or object into rows', 'Removes duplicates', 'Creates a JSON index'], explain: 'The table-valued function json_each represents JSON elements as rows.' },
  { q: 'How is JSONB different from JSON in PostgreSQL?', options: ['No difference', 'JSONB uses a binary representation and supports indexing', 'JSONB is always faster to read', 'JSONB does not support objects'], explain: 'JSONB stores a binary representation and allows special indexes.' },
  { q: 'How do you unfold a PostgreSQL ARRAY into rows?', options: ['json_each', 'unnest', 'REFRESH MATERIALIZED VIEW', 'PRAGMA table_info'], explain: 'PostgreSQL arrays use unnest; json_each applies to JSON.' },
  { q: 'Is there a separate ARRAY type in SQLite?', options: ['Yes, with ARRAY[] syntax', 'Yes, but only for dates', 'No, a JSON array is often used', 'Only via a VIEW'], explain: 'SQLite has no native ARRAY type; a JSON array and json_each are the common analogue.' }
];
EN_CONTENT.theory.l18perf = `
    <h3>VIEW and MATERIALIZED VIEW</h3>
    <p>A regular <code>VIEW</code> is a saved query. A <b>MATERIALIZED VIEW</b> in PostgreSQL additionally stores the result and is refreshed with <code>REFRESH MATERIALIZED VIEW</code>. This is useful for heavy reports, but the result may be stale between refreshes.</p>
    <pre><code>-- PostgreSQL, does not run in SQLite:
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT substr(order_date, 1, 7) AS month, SUM(total) AS revenue
FROM orders GROUP BY 1;
REFRESH MATERIALIZED VIEW monthly_sales;</code></pre>
    <p>SQLite has no separate <code>MATERIALIZED VIEW</code> command. The analogue is a temporary table: <code>CREATE TEMP TABLE ... AS SELECT ...</code>, then <code>DELETE</code> and <code>INSERT ... SELECT</code> to refresh the snapshot.</p>

    <h3>Query plan</h3>
    <p>In PostgreSQL, <code>EXPLAIN ANALYZE</code> shows the plan <b>and actually executes</b> the query, so be careful with data-changing operators. In SQLite, <code>EXPLAIN QUERY PLAN</code> shows the plan without executing the query.</p>
    <pre><code>EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 5;</code></pre>
    <p><code>SCAN</code> means a scan, <code>SEARCH ... USING INDEX</code> — a lookup via an index. Compare the plan before and after changing an index rather than trusting the query's name alone.</p>

    <h3>An index is not universal speedup</h3>
    <ul>
      <li>An index helps lookups, joins and sorting on its columns;</li>
      <li>Column order in a composite index matters;</li>
      <li>Every index takes space and is updated on writes;</li>
      <li>On a small table a scan may be cheaper.</li>
    </ul>
  `;
EN_CONTENT.examples.l18perf = ['Monthly revenue snapshot in a temp table', 'Refreshing a snapshot via DELETE + INSERT', 'SQLite plan before the index', 'Composite index and the SEARCH plan', 'Plan after dropping the index'];
EN_CONTENT.tasks.l18perf = [
  { intro: 'Create a snapshot <code>temp.monthly_revenue</code> with columns <code>month</code> (the first 7 characters of order_date) and <code>revenue</code> (sum of total). Then list only <code>2026-11</code> and <code>2026-12</code>: columns month, revenue, by month ascending.',
    starter: 'DROP TABLE IF EXISTS temp.monthly_revenue;\nCREATE TEMP TABLE monthly_revenue AS\nSELECT substr(order_date, 1, 7) AS month,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY substr(order_date, 1, 7);\n\nSELECT month, revenue\nFROM monthly_revenue\n-- add a condition and sorting\n;',
    hint: 'A snapshot is created via CREATE TEMP TABLE ... AS SELECT. The final SELECT needs WHERE month IN (...) and ORDER BY month.' },
  { intro: 'Create a snapshot <code>temp.customer_spend</code> with the customer name and the sum of all their orders (0 if there are none). List the top-3: columns <code>name</code>, <code>spent</code>, by spent descending, ties by name.',
    starter: 'DROP TABLE IF EXISTS temp.customer_spend;\nCREATE TEMP TABLE customer_spend AS\nSELECT c.name, SUM(o.total) AS spent\nFROM customers c\n-- LEFT JOIN and GROUP BY\n;\n\nSELECT name, spent FROM customer_spend\nORDER BY spent DESC, name\nLIMIT 3;',
    hint: 'LEFT JOIN keeps customers without orders, GROUP BY c.id aggregates their orders, COALESCE replaces NULL with 0.' }
];
EN_CONTENT.quiz.l18perf = [
  { q: 'What does a MATERIALIZED VIEW store in PostgreSQL?', options: ['Only the query text', 'A stored result that must be refreshed periodically', 'Only an index', 'Other DBMSs’ data'], explain: 'A materialized view stores the result; REFRESH MATERIALIZED VIEW updates it.' },
  { q: 'What does EXPLAIN ANALYZE do in PostgreSQL for a SELECT?', options: ['Shows the plan without executing', 'Shows the plan and actually executes the query', 'Drops an index', 'Creates a snapshot'], explain: 'ANALYZE executes the query and collects actual statistics, so side effects of data-changing operators matter.' },
  { q: 'What analogue of MATERIALIZED VIEW does SQLite use?', options: ['A temporary table as a snapshot', 'A recursive CTE always', 'JSONB', 'ARRAY'], explain: 'A temporary table can store the result and be refreshed with DELETE + INSERT.' },
  { q: 'What does SEARCH ... USING INDEX mean in an SQLite plan?', options: ['A lookup via an index', 'A full table scan', 'A syntax error', 'Snapshot refreshing'], explain: 'SEARCH ... USING INDEX denotes an index lookup; SCAN means a scan.' }
];
EN_CONTENT.theory.l19project = `
    <h3>Project task</h3>
    <p>Assemble a mini version of the final work: describe the learning database structure, check relations and data quality, produce three reports and explain the conclusions. This is an <b>original hands-on assignment</b> on the final-project topics.</p>
    <div class="note">📌 For your portfolio prepare a README: business goal, period and metrics; ER schema; table and key list; the SQL queries; report results; limitations and conclusions.</div>

    <h3>Four steps</h3>
    <ol>
      <li><b>Monthly report:</b> revenue and number of orders for each month of 2026, including months without orders.</li>
      <li><b>Customer segments:</b> number of customers, orders and revenue by segment; customers without orders must stay in the report.</li>
      <li><b>Product categories:</b> top-3 categories by revenue with order and unit counts.</li>
      <li><b>Data quality:</b> orders without a customer, without items, and with mismatched totals.</li>
    </ol>

    <h3>How to check the result</h3>
    <ul>
      <li>Compare the report's total revenue with <code>SUM(orders.total)</code>;</li>
      <li>Make sure <code>COUNT(DISTINCT customer_id)</code> does not inflate the customer count because of items;</li>
      <li>For the items sum use <code>quantity * unit_price</code> with an allowed deviation of 0.01;</li>
      <li>Do not confuse <code>user_events.user_id</code> with <code>customers.id</code>.</li>
    </ul>

    <h3>Deployment to PostgreSQL</h3>
    <p>In a real project you create a schema and tables in a separate PostgreSQL database, load data from <code>.sql</code> or <code>.backup</code>, check constraints and create views. In the browser trainer all objects are temporary or exist only in the current connection — this is not a permanent deployment of a working database.</p>
  `;
EN_CONTENT.examples.l19project = ['Step 1 — database table catalog', 'Step 1 — checking key relations', 'Step 2 — monthly report with a calendar', 'Step 3 — customer segment report', 'Step 4 — data problems summary'];
EN_CONTENT.tasks.l19project = [
  { intro: 'Project step 1: produce a report for all 12 months of 2026. Columns <code>month</code> (YYYY-MM), <code>orders</code> and <code>revenue</code>. Use a recursive calendar and a CTE so that months without orders get zeros. Sort by month.',
    starter: 'WITH RECURSIVE months(month) AS (\n  SELECT \'2026-01-01\'\n  UNION ALL\n  SELECT date(month, \'+1 month\') FROM months WHERE month < \'2026-12-01\'\n),\nmonthly AS (\n  SELECT substr(order_date, 1, 7) AS month,\n         COUNT(*) AS orders,\n         ROUND(SUM(total), 2) AS revenue\n  FROM orders GROUP BY substr(order_date, 1, 7)\n)\nSELECT substr(m.month, 1, 7) AS month,\n       COALESCE(x.orders, 0) AS orders,\n       COALESCE(x.revenue, 0) AS revenue\nFROM months m\n-- LEFT JOIN monthly and ORDER BY\n;',
    hint: 'The months calendar contains the 12 first-of-month dates. monthly aggregates orders; LEFT JOIN keeps all months, COALESCE substitutes zeros.' },
  { intro: 'Project step 2: summary by customer segment. Columns <code>segment</code>, <code>customers</code>, <code>orders</code>, <code>revenue</code>. Include customers without orders; sort by segment.',
    starter: 'SELECT c.segment,\n       COUNT(DISTINCT c.id) AS customers,\n       COUNT(o.id) AS orders,\n       COALESCE(SUM(o.total), 0) AS revenue\nFROM customers c\n-- LEFT JOIN orders and GROUP BY\nORDER BY c.segment;',
    hint: 'LEFT JOIN keeps all customers, COUNT(DISTINCT c.id) counts customers, COUNT(o.id) — only real orders.' },
  { intro: 'Project step 3: top-3 product categories by revenue. Columns <code>category</code>, <code>orders</code>, <code>units</code>, <code>revenue</code>. Item revenue is quantity * unit_price. Sort by revenue descending.',
    starter: 'SELECT p.category,\n       COUNT(DISTINCT oi.order_id) AS orders,\n       SUM(oi.quantity) AS units,\n       SUM(oi.quantity * oi.unit_price) AS revenue\nFROM order_items oi\n-- JOIN products and GROUP BY\nORDER BY revenue DESC\nLIMIT 3;',
    hint: 'JOIN products gives the category, COUNT(DISTINCT order_id) does not count one order multiple times, SUM(quantity * unit_price) is revenue.' },
  { intro: 'Project step 4: quality check. List one row with fields <code>orphan_orders</code> (order without a customer), <code>orders_without_items</code> (order without items) and <code>total_mismatches</code> (order total differs from the item sum by more than 0.01).',
    starter: 'WITH checks AS (\n  SELECT o.id, o.total, SUM(i.quantity * i.unit_price) AS items_total\n  FROM orders o LEFT JOIN order_items i ON i.order_id = o.id\n  GROUP BY o.id\n)\nSELECT 0 AS orphan_orders,\n       0 AS orders_without_items,\n       0 AS total_mismatches;',
    hint: 'orphan_orders is found with the orders LEFT JOIN customers anti-join. orders_without_items — items_total IS NULL, total_mismatches — ABS(total - items_total) > 0.01.' }
];
EN_CONTENT.quiz.l19project = [
  { q: 'What do you start a final analytical project with?', options: ['Creating an index on all columns', 'The business goal, metrics, period and data model', 'Deleting extra tables', 'Choosing report colors'], explain: 'First agree the goal, metrics and data structure, then write queries.' },
  { q: 'How do you include months without orders in a monthly report?', options: ['INNER JOIN with orders', 'A recursive calendar and LEFT JOIN', 'Delete such months', 'COUNT(*) without GROUP BY'], explain: 'The calendar defines all months; LEFT JOIN keeps them even without orders.' },
  { q: 'Why LEFT JOIN customers in a customer report?', options: ['To exclude customers without orders', 'To keep customers without orders', 'To create a foreign key', 'To speed up all queries'], explain: 'LEFT JOIN keeps customers rows even without a match in orders.' },
  { q: 'How do you check an order total against its items?', options: ['SUM(quantity * unit_price)', 'COUNT(products)', 'MAX(customer_id)', 'SUM(user_events.id)'], explain: 'An item sum is quantity times price; it is compared with orders.total within an allowed deviation.' }
];
EN_CONTENT.theory.sqlproject = `
    <p>Below is my own summary of the topics of the “SQL and data retrieval” course: a topic map, PostgreSQL/SQLite dialect differences and the structure of the final work.</p>
    <div class="note">📚 For reference the programme describes 2 months of study, 20 hours of theory and 32 hours of practice, 6 comprehensive assignments and a final project “Database deployment and analysis”. Below are independent ACADEM_SQL materials on these topics.</div>

    <h3>Programme → ACADEM_SQL lessons</h3>
    <div class="table-wrap"><table>
      <tr><th>Programme topic</th><th>Where it is reinforced on the site</th></tr>
      <tr><td>SELECT, aliases, WHERE, ORDER BY, LIMIT/OFFSET, DISTINCT, NULL, LIKE</td><td><a href="#/lesson/l1">l1</a>, <a href="#/lesson/l2">l2</a>, <a href="#/lesson/l3">l3</a>, <a href="#/lesson/l15func">l15func</a></td></tr>
      <tr><td>Data types, dates, aggregation, GROUP BY, CASE</td><td><a href="#/lesson/l4">l4</a>, <a href="#/lesson/l7">l7</a>, <a href="#/lesson/l9">l9</a>, <a href="#/lesson/l15func">l15func</a></td></tr>
      <tr><td>LEFT/RIGHT/INNER/FULL/CROSS JOIN, subqueries</td><td><a href="#/lesson/l5">l5</a>–<a href="#/lesson/l6">l6</a></td></tr>
      <tr><td>UNION, EXCEPT, INTERSECT</td><td><a href="#/lesson/l11set">l11set</a></td></tr>
      <tr><td>DDL/DML, constraints, foreign keys</td><td><a href="#/lesson/l12dml">l12dml</a>, <a href="#/lesson/l13erd">l13erd</a></td></tr>
      <tr><td>Window functions, CTEs, recursion, GENERATE_SERIES, catalogs</td><td><a href="#/lesson/l6">l6</a>, <a href="#/lesson/l16cte">l16cte</a></td></tr>
      <tr><td>VIEW, MATERIALIZED VIEW, EXPLAIN ANALYZE</td><td><a href="#/lesson/l14view">l14view</a>, <a href="#/lesson/l18perf">l18perf</a></td></tr>
      <tr><td>JSON and ARRAY</td><td><a href="#/lesson/l17json">l17json</a></td></tr>
      <tr><td>Final project: DB structure, business tasks, reports</td><td><a href="#/lesson/l19project">l19project</a></td></tr>
    </table></div>

    <h3>PostgreSQL and DBeaver: a practical checklist</h3>
    <p>A minimal local database schema can be created like this (run in PostgreSQL, not in the browser):</p>
    <pre><code>-- PostgreSQL
CREATE DATABASE sql_course;
-- Then connect to sql_course via DBeaver:
CREATE SCHEMA analytics;</code></pre>
    <p>For a backup in a terminal with suitable PostgreSQL rights:</p>
    <pre><code>pg_dump -U postgres -d sql_course -F custom -f academy.backup
pg_restore -U postgres -d sql_course academy.backup</code></pre>
    <ol>
      <li>Install PostgreSQL and DBeaver, create a local connection and a separate learning database.</li>
      <li>Create the schema, tables, primary and foreign keys; check the ER relations before loading data.</li>
      <li>Load data from <code>.sql</code> or restore from <code>.backup</code>; make sure all constraints hold.</li>
      <li>Inspect metadata via <code>information_schema</code> and <code>pg_catalog</code>.</li>
      <li>Save the SQL scripts and a README with deployment commands; never publish passwords or real data.</li>
    </ol>

    <h3>Dialect differences</h3>
    <div class="table-wrap"><table>
      <tr><th>PostgreSQL</th><th>SQLite in the browser</th></tr>
      <tr><td>GENERATE_SERIES</td><td>Recursive CTE — <a href="#/lesson/l16cte">l16cte</a></td></tr>
      <tr><td>MATERIALIZED VIEW + REFRESH</td><td>Temporary table as a snapshot — <a href="#/lesson/l18perf">l18perf</a></td></tr>
      <tr><td>EXPLAIN ANALYZE</td><td>EXPLAIN QUERY PLAN — <a href="#/lesson/l18perf">l18perf</a></td></tr>
      <tr><td>JSONB, ARRAY, unnest</td><td>JSON1 and json_each — <a href="#/lesson/l17json">l17json</a></td></tr>
    </table></div>

    <h3>How to use AI safely</h3>
    <ul>
      <li>Ask it to explain a query plan or find a bug, instead of copying the answer unchecked;</li>
      <li>Always run SQL on test data and reconcile the result with a hand calculation;</li>
      <li>Never send passwords, personal or confidential data to third-party services;</li>
      <li>Check that the query matches the business logic and the report period.</li>
    </ul>

    <h3>Additional programme modules</h3>
    <ul>
      <li><b>AI assistants and n8n:</b> automatic report preparation, result delivery and notifications;</li>
      <li><b>Text analysis:</b> summarizing reviews, finding topics and product ideas;</li>
      <li><b>Excel and integration:</b> data export, table merging and passing results into reports;</li>
      <li><b>SQL generation and data cleaning:</b> help with a query draft, but manual logic review is mandatory.</li>
    </ul>
    <p>These topics go beyond the browser SQL trainer: they need separate tools and test data.</p>

    <h3>Final work: case structure</h3>
    <ol>
      <li>Business goal and metrics;</li>
      <li>ERD, tables, keys and constraints;</li>
      <li>Data quality and completeness checks;</li>
      <li>SQL and results of three reports;</li>
      <li>Conclusions, limitations and a portfolio README.</li>
    </ol>
    <p>The practical project steps are already built into <a href="#/lesson/l19project">lesson 20</a> with automatic checking.</p>
  `;
EN_CONTENT.quiz.sqlproject = [
  { q: 'Where on the site are recursion and GENERATE_SERIES covered?', options: ['l16cte', 'l1', 'l12dml', 'resources'], explain: 'Lesson l16cte shows a recursive CTE and PostgreSQL GENERATE_SERIES.' },
  { q: 'What must be done to a MATERIALIZED VIEW after data changes?', options: ['Nothing', 'Refresh it via REFRESH MATERIALIZED VIEW', 'Delete the source tables', 'Create an ARRAY'], explain: 'A materialized view stores the result, so after data changes it must be refreshed.' },
  { q: 'How is EXPLAIN ANALYZE different from EXPLAIN QUERY PLAN?', options: ['No difference', 'In PostgreSQL, ANALYZE additionally executes the query and collects statistics', 'QUERY PLAN is always faster for writes', 'They are different languages'], explain: 'ANALYZE shows actual execution; in SQLite, EXPLAIN QUERY PLAN shows the plan without executing the query.' },
  { q: 'What should be the first section of the final case?', options: ['A secret key', 'Business goal, metrics and data model', 'A list of installed programs', 'Chart colors'], explain: 'First describe the goal, metrics, period and data structure.' }
];

/* EN translations: resources, portfolio, program, analyst (fragment) */
EN_CONTENT.theory.resources = `
    <h3>📖 Cheat sheets and syntax</h3>
    <ul>
      <li><a href="https://habr.com/ru/articles/564390/" target="_blank" rel="noopener">Habr — SQL memo/cheat sheet</a> — a brief overview of commands and syntax</li>
      <li><a href="https://coddy.tech/cheat-sheets/ru/sql" target="_blank" rel="noopener">Coddy — SQL cheat sheet</a> — a compact reference for quick revision</li>
      <li><a href="https://www.internet-technologies.ru/blog/solutions/sintaksis-sql.html" target="_blank" rel="noopener">Internet-Technologies — SQL syntax</a> — a detailed syntax walkthrough with examples</li>
    </ul>

    <h3>🧪 Testing and assessment (for your résumé and portfolio)</h3>
    <p>Take these tests and earn certificates — you can list them in your résumé and show them at an interview:</p>
    <div class="table-wrap"><table>
      <tr><th>Platform</th><th>What it gives</th><th>Link</th></tr>
      <tr><td><b>HackerRank</b></td><td>SQL certificate (Skill Certification), skill rating</td><td><a href="https://www.hackerrank.com/certificates?domain=sql" target="_blank" rel="noopener">hackerrank.com</a></td></tr>
      <tr><td><b>LeetCode</b></td><td>Top-50 SQL problems, rating, interview prep</td><td><a href="https://leetcode.com/studyplan/top-sql-50/" target="_blank" rel="noopener">leetcode.com</a></td></tr>
      <tr><td><b>W3Schools</b></td><td>Free course + SQL certificate</td><td><a href="https://www.w3schools.com/sql/" target="_blank" rel="noopener">w3schools.com</a></td></tr>
      <tr><td><b>SQLZoo</b></td><td>Hands-on exercises with auto-checking</td><td><a href="https://sqlzoo.net/" target="_blank" rel="noopener">sqlzoo.net</a></td></tr>
      <tr><td><b>Codecademy</b></td><td>Interactive course + certificate</td><td><a href="https://www.codecademy.com/learn/learn-sql" target="_blank" rel="noopener">codecademy.com</a></td></tr>
      <tr><td><b>TestDome</b></td><td>SQL test assignments (for hiring screening)</td><td><a href="https://www.testdome.com/sql-interview-questions/" target="_blank" rel="noopener">testdome.com</a></td></tr>
      <tr><td><b>Interview Query</b></td><td>SQL interview questions (in English)</td><td><a href="https://www.interviewquery.com/questions/sql-interview-questions/" target="_blank" rel="noopener">interviewquery.com</a></td></tr>
    </table></div>

    <h3>🎓 Certificate courses</h3>
    <div class="table-wrap"><table>
      <tr><th>Platform</th><th>Course</th><th>Certificate</th></tr>
      <tr><td><b>Coursera</b></td><td><a href="https://www.coursera.org/learn/sql-for-data-science" target="_blank" rel="noopener">SQL for Data Science</a></td><td>✅ Yes (can be listed in your résumé)</td></tr>
      <tr><td><b>DataCamp</b></td><td><a href="https://www.datacamp.com" target="_blank" rel="noopener">DataCamp</a> — SQL and analytics</td><td>✅ Yes</td></tr>
      <tr><td><b>Udemy</b></td><td><a href="https://www.udemy.com" target="_blank" rel="noopener">Udemy</a> — SQL courses</td><td>✅ Yes</td></tr>
      <tr><td><b>LinkedIn Learning</b></td><td><a href="https://www.linkedin.com/learning" target="_blank" rel="noopener">LinkedIn Learning</a> — SQL courses</td><td>✅ Yes (visible on your LinkedIn profile)</td></tr>
      <tr><td><b>freeCodeCamp</b></td><td><a href="https://www.freecodecamp.org" target="_blank" rel="noopener">freeCodeCamp</a> — free courses</td><td>✅ Yes</td></tr>
      <tr><td><b>Eduonix</b></td><td><a href="https://www.eduonix.com" target="_blank" rel="noopener">Eduonix</a></td><td>✅ Yes</td></tr>
      <tr><td><b>Pluralsight</b></td><td><a href="https://www.pluralsight.com" target="_blank" rel="noopener">Pluralsight</a></td><td>✅ Yes</td></tr>
    </table></div>

    <h3>🇷🇺 Russian-language resources</h3>
    <ul>
      <li><a href="https://sql-ex.ru/" target="_blank" rel="noopener">SQL-EX</a> — SQL problems by difficulty level (in Russian)</li>
      <li><a href="https://habr.com/ru/articles/564390/" target="_blank" rel="noopener">Habr — SQL cheat sheet</a></li>
      <li><a href="https://www.internet-technologies.ru/blog/solutions/sintaksis-sql.html" target="_blank" rel="noopener">Internet-Technologies — SQL syntax</a></li>
    </ul>

    <h3>🌐 Video and other platforms</h3>
    <ul>
      <li><a href="https://www.youtube.com" target="_blank" rel="noopener">YouTube</a> — free SQL video lessons</li>
    </ul>

    <div class="note">💡 <b>Tip:</b> start with HackerRank (earn an SQL certificate) and LeetCode Top-50 — recruiters recognize these best. Then Coursera “SQL for Data Science” for a full certificate in your résumé.</div>
  `;
EN_CONTENT.theory.portfolio = `
    <h3>📌 Why this matters</h3>
    <p>After finishing the programme, this project can (and should!) be made public and shown at an interview as a case study: “what and how I learned”.</p>

    <h3>1. Preparation before publishing</h3>
    <ul>
      <li>✅ No passwords, tokens or API keys (there are none in the project)</li>
      <li>✅ No personal emails/phones in the files</li>
      <li>✅ The README looks presentable</li>
    </ul>

    <h3>2. Make the repository public</h3>
    <ol>
      <li>Open the repository on GitHub</li>
      <li><b>Settings</b> → at the bottom <b>Danger Zone</b> → <b>Change repository visibility</b></li>
      <li><b>Make public</b> → confirm by typing the repository name</li>
      <li>Repository link: <a href="https://github.com/alxbykov-dev/ACADEM_SQL" target="_blank" rel="noopener">github.com/alxbykov-dev/ACADEM_SQL</a> — available to everyone · GitHub: <a href="https://github.com/alxbykov-dev" target="_blank" rel="noopener">@alxbykov-dev</a></li>
    </ol>

    <h3>3. Run the project locally</h3>
    <p>No separate deployment is needed: the project is code in a public repository, the site runs with one command on your own computer.</p>
    <ol>
      <li>Clone the repository: <code>git clone https://github.com/alxbykov-dev/ACADEM_SQL.git</code></li>
      <li>In the project folder: <code>python3 serve.py 8080</code></li>
      <li>Open <code>http://localhost:8080</code> · GitHub: <a href="https://github.com/alxbykov-dev" target="_blank" rel="noopener">@alxbykov-dev</a></li>
    </ol>

    <h3>4. What to show in your résumé</h3>
    <pre><code>Projects:
• ACADEM_SQL — an interactive SQL tutorial (GitHub, public): a tutorial
  from scratch to junior analyst — 20 lessons, 105 examples, 30 auto-graded tasks,
  a sandbox (SQLite in the browser via WASM).
  Stack: HTML/CSS/JavaScript, sql.js. [GitHub link]</code></pre>

    <h3>5. The interview pitch (60 seconds)</h3>
    <p>A ready-made script — tell it in your own words, but follow this structure:</p>
    <div class="note">🗣 <b>Task.</b> I completed an intensive SQL programme and built an interactive tutorial to consolidate the material — this is my portfolio project.<br><br>
    <b>What's inside.</b> Twenty lessons: theory, 105 runnable examples and 30 auto-graded tasks. Plus 76 quiz questions in lessons, 9 in materials, 21 interview questions and 9 reference sections.<br><br>
    <b>How I built it.</b> Two learning databases (7 tables “Academy” and 3 tables “Construction”) are generated deterministically and run right in the browser: SQLite via WebAssembly, no server. There is a verifier script that runs all examples and reference solutions, checks data invariants and lesson structure (188 checks = 105 examples + 30 references + 53 invariants and structural checks) — like automated tests. Everything is in Git, with documentation and a study plan in the repository.<br><br>
    <b>Texts</b> are original summaries. Bonus module: <a href="#/lesson/sqlproject">SQL programme map and final project</a>.<br><br>
    <b>What it shows.</b> I can explain SQL, automate result checking, build an interface and document my work — plus automation experience helps me understand data infrastructure.</div>

    <h3>6. What they might ask next</h3>
    <ul>
      <li><b>“Why SQLite and not PostgreSQL?”</b> → a learning project must work offline in a browser; the syntax matches 95%, dialect differences are marked in the cheat sheet.</li>
      <li><b>“How do you verify correctness?”</b> → the verifier <code>tools/verify-tasks.cjs</code> runs the reference solutions and all examples, checks invariants and lesson structure (188 checks = 105 examples + 30 references + 53 invariants and structural checks), and fails with a non-zero code on error.</li>
      <li><b>“What was the hardest part?”</b> → window functions and the SELECT execution order; an honest answer + what you did to figure it out.</li>
      <li><b>“How is this useful to an employer?”</b> → the ability to explain and document data is part of an analyst's job: reports, metrics, onboarding colleagues.</li>
    </ul>

    <h3>7. “Ready to publish” checklist</h3>
    <ul>
      <li>☐ All 20 lessons completed, tasks solved</li>
      <li>☐ Résumé updated (GitHub link)</li>
      <li>☐ Repository made public</li>
      <li>☐ The project runs locally with <code>python3 serve.py 8080</code></li>
      <li>☐ The 60-second pitch rehearsed out loud</li>
      <li>☐ Answers to 4 likely questions — ready</li>
    </ul>
  `;
EN_CONTENT.theory.program = `
    <h3>About the programme</h3>
    <p>This is a reference page about the <b>“Systems Analyst”</b> programme: online format, <b>45 academic hours</b>, <b>10 weeks</b> and <b>8 modules</b>.</p>
    <div class="note">📌 The programme covers systems analysis as a whole: requirements, modelling, data, APIs, events and architecture. ACADEM_SQL covers the SQL part and hands-on practice on a learning database; the other modules need separate materials.</div>

    <h3>Programme modules and their link to the tutorial</h3>
    <div class="table-wrap"><table>
      <tr><th>Module</th><th>What the programme covers</th><th>What ACADEM_SQL does</th></tr>
      <tr><td>1. Digital product and team</td><td>Product lifecycle, roles, Agile/Scrum</td><td>Task context and analytical metric formulation</td></tr>
      <tr><td>2. Requirements</td><td>Business and technical requirements, User Story, Use Case</td><td>Clarifying the period, grain and metric definition</td></tr>
      <tr><td>3. Scenarios and processes</td><td>BPMN, UML, user journey</td><td>Lesson <code>l10</code>: the <code>view → cart → checkout → purchase</code> funnel</td></tr>
      <tr><td>4. Databases and SQL</td><td>Relational tables, PK/FK, ERD, selection and filtering</td><td>Lessons <code>l1–l5</code>, new <code>l13erd</code> (num 14)</td></tr>
      <tr><td>5. API</td><td>REST, gRPC, Swagger, Postman, API contracts</td><td>Outside the SQL sandbox; separate API materials are needed</td></tr>
      <tr><td>6. Events</td><td>Events, brokers and failure handling</td><td>The <code>user_events</code> table</td></tr>
      <tr><td>7. Architecture</td><td>Monolith/microservices and the C4 notation</td><td>Architecture diagrams — separately</td></tr>
      <tr><td>8. Final project</td><td>An agreed analytical document from requirements to architecture</td><td>The <code>portfolio</code> section and the <code>l19project</code> final project</td></tr>
    </table></div>

    <h3>How to use the new SQL practice</h3>
    <p>Five additional lessons are practice for the programme's SQL part:</p>
    <ul>
      <li><b>num 12, <code>l11set</code></b> — UNION, INTERSECT, EXCEPT;</li>
      <li><b>num 13, <code>l12dml</code></b> — DDL/DML: CREATE, INSERT, UPDATE, DELETE, ALTER, DROP and transactions;</li>
      <li><b>num 14, <code>l13erd</code> — ERD, PK/FK and cardinality;</li>
      <li><b>num 15, <code>l14view</code></b> — VIEW and indexes;</li>
      <li><b>num 16, <code>l15func</code></b> — numbers, strings, CAST and LIMIT/OFFSET.</li>
    </ul>
    <p>Four lessons continue the numbering: <b>17 <code>l16cte</code></b> — CTEs and recursion, <b>18 <code>l17json</code></b> — JSON/ARRAY, <b>19 <code>l18perf</code></b> — materialized views and plans, <b>20 <code>l19project</code></b> — the final project. Programme map: <a href="#/lesson/sqlproject">“SQL and the final project”</a>.</p>
    <p>Number 11 is already taken by the “SQL on a construction site” lesson, so the new lessons start numbering from 12.</p>

    <h3>Checkpoints</h3>
    <ul>
      <li>I can explain PK, FK and the “one to many” relation on the Academy schema;</li>
      <li>I can formulate a metric and a period before writing a query;</li>
      <li>I solve the new lessons' tasks without hints and verify the result;</li>
      <li>I do not confuse website visitors <code>user_events.user_id</code> with <code>customers</code>;</li>
      <li>For API, BPMN/UML, Kafka and C4 I study separate materials.</li>
    </ul>
  `;
EN_CONTENT.theory.analyst = `
    <h3>Analyst and product</h3>
    <p>An analyst connects a user need with data and a product requirement. This page collects the supporting topics that help formulate SQL tasks not merely as technical queries.</p>
    <ul>
      <li>clarify the business goal, the period and the metric grain;</li>
      <li>describe the user path and the events a funnel is built from;</li>
      <li>agree tables, keys and relations before writing a query;</li>
      <li>verify the result on an understandable product example.</li>
    </ul>
    <p>A detailed module mapping is on the <a href="#/lesson/program">“Systems analyst: programme map”</a> page.</p>
  `;

/* EN translations: game challenges (fragment of i18n-en.js) */
EN_CONTENT.game = {
  bugs: {
    'missing-where': { title: 'Forgotten WHERE', description: 'We need id and total of delivered orders only. The source query is missing its condition.', hint: "Add WHERE status = 'доставлен' and ORDER BY id." },
    'wrong-join': { title: 'Wrong JOIN', description: 'We need customers who have no orders. INNER JOIN keeps only buyers.', hint: 'Use LEFT JOIN and keep rows where o.id IS NULL.' },
    'null-filter': { title: 'NULL mistake', description: 'We need employees without a manager. Comparing manager_id = NULL finds nothing.', hint: 'To test for an empty value use IS NULL.' },
    'wrong-group': { title: 'Lost grouping', description: 'We need the average order value separately for each order status.', hint: 'Add GROUP BY status; round the average for a tidy result.' }
  },
  missions: {
    'orphan-customers': { title: 'Customers without orders', description: 'Find customers without orders and show the name and the number of orders — it must be 0.', starter: '-- Use LEFT JOIN, GROUP BY and HAVING', hint: 'COUNT(o.id) counts only real orders; keep groups with COUNT(o.id) = 0.' },
    'revenue': { title: 'Total revenue', description: 'Sum total over all orders and round the result to two decimals.', starter: '-- Write an aggregate SELECT', hint: 'SUM(total) gives the sum, ROUND(..., 2) rounds the result.' },
    'top-products': { title: 'Top-3 by price', description: 'List name and price of the three most expensive products.', hint: 'Sort by price DESC and limit the result with LIMIT 3.' },
    'order-items-revenue': { title: 'Item revenue', description: 'Compute revenue from order_items: quantity × unit_price.', hint: 'Multiply quantity by unit_price inside SUM.' },
    'department-staff': { title: 'Staff by department', description: 'For each department show the name and the number of employees.', hint: 'Start from departments, use LEFT JOIN and COUNT(e.id), then GROUP BY.' }
  },
  daily: [
    { title: 'Orders of the day', description: 'Count the total number of orders.', hint: 'COUNT(*) over the orders table.' },
    { title: 'Customers of the day', description: 'Count the number of customers.', hint: 'COUNT(*) over the customers table.' },
    { title: 'Revenue of the day', description: 'Sum total over orders.', hint: 'SUM(total) and ROUND to two decimals.' },
    { title: 'Products of the day', description: 'List the three most expensive products.', hint: 'Sort by price descending and LIMIT 3.' },
    { title: 'Cities of the day', description: 'List unique customer cities in alphabetical order.', hint: 'DISTINCT removes duplicates, ORDER BY sorts the cities.' },
    { title: 'Events of the day', description: 'Count events by each type.', hint: 'COUNT(*) and GROUP BY event_type; sort by type.' },
    { title: 'Items of the day', description: 'Compute revenue from order_items.', hint: 'SUM(quantity * unit_price) over order_items.' }
  ]
};
