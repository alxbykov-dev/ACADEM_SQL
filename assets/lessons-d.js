/* ACADEM_SQL — расширенный модуль: CTE, JSON, производительность и итоговый проект.
   Тексты и задания написаны заново.
   Браузерный тренажёр использует SQLite, различия PostgreSQL отмечены в theory. */

LESSONS.push({
  id: 'l16cte',
  num: 17,
  title: 'CTE, рекурсия и каталоги',
  subtitle: 'Запросы по шагам, последовательности, иерархии и метаданные базы',
  theory: `
    <h3>CTE — именованный промежуточный результат</h3>
    <p><code>WITH</code> позволяет назвать промежуточный <code>SELECT</code> и использовать его дальше. Это упрощает сложный отчёт: каждый этап можно проверить отдельно.</p>
    <pre><code>WITH delivered AS (
  SELECT customer_id, SUM(total) AS revenue
  FROM orders
  WHERE status = 'доставлен'
  GROUP BY customer_id
)
SELECT c.name, d.revenue
FROM delivered d
JOIN customers c ON c.id = d.customer_id;</code></pre>
    <p>CTE не обязательно создаёт отдельную таблицу: база может встроить запрос в основной план выполнения. Для повторного использования большого результата иногда лучше временная таблица.</p>

    <h3>Рекурсивный CTE</h3>
    <p>Рекурсивный запрос состоит из <b>якоря</b> (начальных строк), рекурсивной части и условия остановки. Каждый шаг добавляет строки к результату.</p>
    <pre><code>WITH RECURSIVE seq(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM seq WHERE n &lt; 10
)
SELECT n FROM seq;</code></pre>
    <p>В PostgreSQL для последовательности часто используют <code>GENERATE_SERIES</code>. В SQLite удобный переносимый аналог — рекурсивный CTE. Обязательно задайте условие остановки, иначе рекурсия не завершится.</p>

    <h3>Иерархия сотрудников</h3>
    <p>Столбец <code>employees.manager_id</code> описывает связь «сотрудник — руководитель». Рекурсивный CTE разворачивает дерево: корень имеет глубину 0, его непосредственные подчинённые — глубину 1 и так далее.</p>
    <pre><code>WITH RECURSIVE reports(id, name, manager_id, depth) AS (
  SELECT id, name, manager_id, 0 FROM employees WHERE id = 1
  UNION ALL
  SELECT e.id, e.name, e.manager_id, r.depth + 1
  FROM employees e
  JOIN reports r ON e.manager_id = r.id
)
SELECT id, name, depth FROM reports;</code></pre>

    <h3>Каталоги и метаданные</h3>
    <p>SQLite хранит список объектов в <code>sqlite_master</code>, структуру таблицы показывает <code>PRAGMA table_info</code>. В PostgreSQL для этого используют <code>information_schema</code> и <code>pg_catalog</code>. Метаданные помогают аналитику понять, какие таблицы и столбцы действительно существуют.</p>
    <div class="note">ℹ️ Примеры и задания этого урока выполняются в SQLite. PostgreSQL-синтаксис приведён для переноса навыков в другую СУБД.</div>
  `,
  examples: [
    { title: 'CTE с выручкой только по доставленным заказам', sql: "WITH delivered AS (SELECT customer_id, SUM(total) AS revenue FROM orders WHERE status = 'доставлен' GROUP BY customer_id) SELECT c.name, ROUND(d.revenue, 2) AS revenue FROM delivered d JOIN customers c ON c.id = d.customer_id ORDER BY d.revenue DESC LIMIT 5;" },
    { title: 'Рекурсивная последовательность 1–8 и квадраты', sql: 'WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 8) SELECT n, n * n AS square FROM seq ORDER BY n;' },
    { title: 'Рекурсивный календарь на 2026 год', sql: "WITH RECURSIVE months(month) AS (SELECT '2026-01-01' UNION ALL SELECT date(month, '+1 month') FROM months WHERE month < '2026-12-01') SELECT month FROM months ORDER BY month;" },
    { title: 'Подчинённые сотрудника с id = 1 и глубина', sql: 'WITH RECURSIVE reports(id, name, manager_id, depth) AS (SELECT id, name, manager_id, 0 FROM employees WHERE id = 1 UNION ALL SELECT e.id, e.name, e.manager_id, r.depth + 1 FROM employees e JOIN reports r ON e.manager_id = r.id) SELECT id, name, depth FROM reports ORDER BY depth, id;' },
    { title: 'Каталог основных таблиц и представлений', sql: "SELECT name, type FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY type, name;" }
  ],
  task: {
    intro: 'С помощью рекурсивного CTE выведите числа от 1 до 12. Результат: два столбца <code>n</code> и <code>square</code> (квадрат числа), по возрастанию n.',
    starter: 'WITH RECURSIVE seq(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM seq WHERE n < 12\n)\nSELECT n, n AS square\nFROM seq\nORDER BY n;',
    solution: 'WITH RECURSIVE seq(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM seq WHERE n < 12\n)\nSELECT n, n * n AS square\nFROM seq\nORDER BY n;',
    ordered: true,
    checkColumns: true,
    hint: 'В якоре начинается с 1, в рекурсивной части n увеличивается на 1, пока n < 12. Во втором столбце нужно n * n, а не n.'
  },
  quiz: [
    { q: 'Из чего состоит рекурсивный CTE?', options: ['Только якоря', 'Якоря, рекурсивной части и условия остановки', 'Только условия остановки', 'Обязательно из четырёх SELECT'], answer: 1, explain: 'Рекурсия начинается с якоря, затем рекурсивная часть продолжается до условия остановки.' },
    { q: 'Чем заменяют GENERATE_SERIES в SQLite?', options: ['CREATE ARRAY', 'MATERIALIZED VIEW', 'Рекурсивным CTE', 'PRAGMA'], answer: 2, explain: 'Последовательность можно сгенерировать рекурсивным CTE с якорем и условием остановки.' },
    { q: 'Для чего нужен CTE в отчёте?', options: ['Безусловно увеличить скорость', 'Разбить сложный запрос на проверяемые этапы', 'Создать индекс', 'Заменить все JOIN'], answer: 1, explain: 'Именованный CTE упрощает структуру и отладку; реальная производительность зависит от плана запроса.' },
    { q: 'Где SQLite хранит список основных объектов базы?', options: ['information_schema', 'pg_catalog', 'sqlite_master', 'user_events'], answer: 2, explain: 'SQLite использует sqlite_master; information_schema и pg_catalog характерны для PostgreSQL.' }
  ]
});

LESSONS.push({
  id: 'l17json',
  num: 18,
  title: 'JSON и массивы',
  subtitle: 'JSON1 в SQLite, JSON/JSONB и ARRAY в PostgreSQL',
  theory: `
    <h3>JSON — структура внутри строки</h3>
    <p>JSON удобен для гибких полей: адреса, настроек, тегов или вложенных объектов. В SQLite такие данные обычно хранят как <code>TEXT</code> и работают с ними функциями JSON1.</p>
    <pre><code>SELECT json_extract(payload, '$.city')
FROM customers;</code></pre>
    <p>Функция <code>json_each</code> разворачивает JSON-массив или объект в строки. Это позволяет соединить элементы массива с другой таблицей через обычный <code>JOIN</code>.</p>

    <h3>JSON и JSONB в PostgreSQL</h3>
    <p><code>JSON</code> хранит исходный текст, <code>JSONB</code> — бинарное представление, удобное для обработки и индексирования. Для извлечения значения используют операторы <code>-&gt;</code> и <code>-&gt;&gt;</code>.</p>
    <pre><code>-- PostgreSQL, не выполняется в SQLite:
SELECT payload -&gt;&gt; 'city' FROM customers;
SELECT * FROM jsonb_array_elements(tags);</code></pre>

    <h3>ARRAY — отдельный тип PostgreSQL</h3>
    <p>PostgreSQL поддерживает нативные массивы <code>ARRAY[...]</code> и функцию <code>unnest</code>. В SQLite отдельного типа ARRAY нет; часто используют JSON-массив и <code>json_each</code>.</p>
    <pre><code>-- PostgreSQL, не выполняется в SQLite:
SELECT * FROM unnest(ARRAY[1, 2, 3]);</code></pre>
    <div class="note">✅ В текущем sql.js поддерживаются <code>json</code>, <code>json_extract</code>, <code>json_object</code>, <code>json_each</code> и <code>json_valid</code>. Доступность JSON1 зависит от сборки SQLite в других средах.</div>
  `,
  examples: [
    { title: 'Извлечение полей JSON-объекта', sql: "SELECT json_extract('{\"city\":\"Москва\",\"score\":4.5}', '$.city') AS city, json_extract('{\"city\":\"Москва\",\"score\":4.5}', '$.score') AS score;" },
    { title: 'Разворот JSON-массива через json_each', sql: "SELECT key, value FROM json_each('[10,20,30]') ORDER BY key;" },
    { title: 'Создание JSON-объекта из строки таблицы', sql: "SELECT json_object('city', city, 'segment', segment) AS payload FROM customers WHERE id = 1;" },
    { title: 'Соединение элементов массива с products', sql: "SELECT p.id, p.name FROM json_each('[1,4,14]') j JOIN products p ON p.id = CAST(j.value AS INTEGER) ORDER BY p.id;" },
    { title: 'Проверка корректности JSON', sql: "SELECT json_valid('{\"a\":1}') AS valid, json_valid('{bad}') AS invalid;" }
  ],
  task: {
    intro: 'Разверните JSON-массив <code>[3,1,4,2]</code> через <code>json_each</code>. Выведите один столбец <code>n</code> с целыми элементами, по возрастанию.',
    starter: "SELECT value AS n\nFROM json_each('[3,1,4,2]')\n-- приведите value к INTEGER и добавьте сортировку\n;",
    solution: "SELECT CAST(value AS INTEGER) AS n\nFROM json_each('[3,1,4,2]')\nORDER BY n;",
    ordered: true,
    checkColumns: true,
    hint: 'json_each возвращает value; CAST(value AS INTEGER) преобразует элемент, ORDER BY n сортирует результат.'
  },
  quiz: [
    { q: 'Что делает json_each?', options: ['Создаёт таблицу customers', 'Разворачивает JSON-массив или объект в строки', 'Удаляет дубли', 'Создаёт индекс JSON'], answer: 1, explain: 'Табличная функция json_each представляет элементы JSON в виде строк.' },
    { q: 'Чем JSONB отличается от JSON в PostgreSQL?', options: ['Ничем', 'JSONB использует бинарное представление и поддерживает индексирование', 'JSONB всегда быстрее для чтения', 'JSONB не поддерживает объекты'], answer: 1, explain: 'JSONB хранит бинарное представление и позволяет создавать специальные индексы.' },
    { q: 'Как развернуть PostgreSQL ARRAY в строки?', options: ['json_each', 'unnest', 'REFRESH MATERIALIZED VIEW', 'PRAGMA table_info'], answer: 1, explain: 'Для массивов PostgreSQL используют unnest; json_each применяется к JSON.' },
    { q: 'Есть ли отдельный тип ARRAY в SQLite?', options: ['Да, с синтаксисом ARRAY[]', 'Да, но только для дат', 'Нет, часто используют JSON-массив', 'Только через VIEW'], answer: 2, explain: 'SQLite не имеет нативного типа ARRAY; JSON-массив и json_each — распространённый аналог.' }
  ]
});

LESSONS.push({
  id: 'l18perf',
  num: 19,
  title: 'MATERIALIZED VIEW и план запроса',
  subtitle: 'Снапшоты отчётов, индексы и различия EXPLAIN в PostgreSQL и SQLite',
  theory: `
    <h3>VIEW и MATERIALIZED VIEW</h3>
    <p>Обычный <code>VIEW</code> — сохранённый запрос. <b>MATERIALIZED VIEW</b> в PostgreSQL дополнительно хранит результат и обновляется командой <code>REFRESH MATERIALIZED VIEW</code>. Это полезно для тяжёлых отчётов, но результат может быть устаревшим между обновлениями.</p>
    <pre><code>-- PostgreSQL, не выполняется в SQLite:
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT substr(order_date, 1, 7) AS month, SUM(total) AS revenue
FROM orders GROUP BY 1;
REFRESH MATERIALIZED VIEW monthly_sales;</code></pre>
    <p>В SQLite отдельной команды <code>MATERIALIZED VIEW</code> нет. Аналог — временная таблица: <code>CREATE TEMP TABLE ... AS SELECT ...</code>, затем <code>DELETE</code> и <code>INSERT ... SELECT</code> для обновления снапшота.</p>

    <h3>План запроса</h3>
    <p>В PostgreSQL <code>EXPLAIN ANALYZE</code> показывает план <b>и фактически выполняет</b> запрос, поэтому будьте осторожны с изменяющими данными операторами. В SQLite <code>EXPLAIN QUERY PLAN</code> показывает план без выполнения запроса.</p>
    <pre><code>EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 5;</code></pre>
    <p><code>SCAN</code> означает перебор, <code>SEARCH ... USING INDEX</code> — поиск через индекс. Сравнивайте план до и после изменения индекса, а не доверяйте только названию запроса.</p>

    <h3>Индекс — не универсальное ускорение</h3>
    <ul>
      <li>Индекс помогает поискам, соединениям и сортировке по его столбцам;</li>
      <li>Порядок столбцов составного индекса важен;</li>
      <li>Каждый индекс занимает место и обновляется при записи;</li>
      <li>На маленькой таблице перебор может быть дешевле.</li>
    </ul>
  `,
  examples: [
    { title: 'Снапшот месячной выручки во временной таблице', sql: 'DROP TABLE IF EXISTS temp.monthly_sales; CREATE TEMP TABLE monthly_sales AS SELECT substr(order_date, 1, 7) AS month, ROUND(SUM(total), 2) AS revenue FROM orders GROUP BY substr(order_date, 1, 7); SELECT * FROM monthly_sales ORDER BY month;' },
    { title: 'Обновление снапшота через DELETE + INSERT', sql: 'DELETE FROM temp.monthly_sales; INSERT INTO temp.monthly_sales SELECT substr(order_date, 1, 7), ROUND(SUM(total), 2) FROM orders GROUP BY substr(order_date, 1, 7); SELECT COUNT(*) AS refreshed_months FROM temp.monthly_sales;' },
    { title: 'План SQLite до индекса', sql: 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 5 ORDER BY order_date;' },
    { title: 'Составной индекс и план SEARCH', sql: 'CREATE INDEX IF NOT EXISTS idx_orders_customer_date ON orders(customer_id, order_date); EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 5 ORDER BY order_date;' },
    { title: 'План после удаления индекса', sql: 'DROP INDEX IF EXISTS idx_orders_customer_date; EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 5 ORDER BY order_date;' }
  ],
  task: {
    intro: 'Создайте снапшот <code>temp.monthly_revenue</code> со столбцами <code>month</code> (первые 7 символов order_date) и <code>revenue</code> (сумма total). Затем выведите только <code>2026-11</code> и <code>2026-12</code>: столбцы month, revenue, по возрастанию month.',
    starter: 'DROP TABLE IF EXISTS temp.monthly_revenue;\nCREATE TEMP TABLE monthly_revenue AS\nSELECT substr(order_date, 1, 7) AS month,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY substr(order_date, 1, 7);\n\nSELECT month, revenue\nFROM monthly_revenue\n-- добавьте условие и сортировку\n;',
    solution: 'DROP TABLE IF EXISTS temp.monthly_revenue;\nCREATE TEMP TABLE monthly_revenue AS\nSELECT substr(order_date, 1, 7) AS month,\n       ROUND(SUM(total), 2) AS revenue\nFROM orders\nGROUP BY substr(order_date, 1, 7);\n\nSELECT month, revenue\nFROM monthly_revenue\nWHERE month IN (\'2026-11\', \'2026-12\')\nORDER BY month;',
    ordered: true,
    checkColumns: true,
    hint: 'Снапшот создаётся через CREATE TEMP TABLE ... AS SELECT. В финальном SELECT нужны WHERE month IN (...) и ORDER BY month.'
  },
  extraTasks: [
    {
      intro: 'Создайте снапшот <code>temp.customer_spend</code> с именем клиента и суммой всех его заказов (0, если заказов нет). Выведите top-3: столбцы <code>name</code>, <code>spent</code>, по убыванию spent, при равенстве — по name.',
      starter: 'DROP TABLE IF EXISTS temp.customer_spend;\nCREATE TEMP TABLE customer_spend AS\nSELECT c.name, SUM(o.total) AS spent\nFROM customers c\n-- LEFT JOIN и GROUP BY\n;\n\nSELECT name, spent FROM customer_spend\nORDER BY spent DESC, name\nLIMIT 3;',
      solution: 'DROP TABLE IF EXISTS temp.customer_spend;\nCREATE TEMP TABLE customer_spend AS\nSELECT c.name, COALESCE(SUM(o.total), 0) AS spent\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id;\n\nSELECT name, spent FROM customer_spend\nORDER BY spent DESC, name\nLIMIT 3;',
      ordered: true,
      checkColumns: true,
      hint: 'LEFT JOIN сохраняет клиентов без заказов, GROUP BY c.id агрегирует их заказы, COALESCE заменяет NULL на 0.'
    }
  ],
  quiz: [
    { q: 'Что хранит MATERIALIZED VIEW в PostgreSQL?', options: ['Только текст запроса', 'Сохранённый результат, который нужно периодически обновлять', 'Только индекс', 'Данные других СУБД'], answer: 1, explain: 'Материализованное представление хранит результат; для обновления используют REFRESH MATERIALIZED VIEW.' },
    { q: 'Что делает EXPLAIN ANALYZE в PostgreSQL для SELECT?', options: ['Только показывает план без выполнения', 'Показывает план и фактически выполняет запрос', 'Удаляет индекс', 'Создаёт снапшот'], answer: 1, explain: 'ANALYZE выполняет запрос и собирает фактическую статистику, поэтому нужно учитывать побочные эффекты изменяющих операторов.' },
    { q: 'Какой аналог MATERIALIZED VIEW использует SQLite?', options: ['Временная таблица как снапшот', 'Рекурсивный CTE всегда', 'JSONB', 'ARRAY'], answer: 0, explain: 'Во временной таблице можно хранить результат и обновлять его DELETE + INSERT.' },
    { q: 'Что означает SEARCH ... USING INDEX в плане SQLite?', options: ['Поиск через индекс', 'Полный перебор таблицы', 'Ошибка синтаксиса', 'Обновление снапшота'], answer: 0, explain: 'SEARCH ... USING INDEX обозначает поиск по индексу; SCAN означает перебор.' }
  ]
});

LESSONS.push({
  id: 'l19project',
  num: 20,
  title: 'Итоговый проект: развёртывание и анализ БД',
  subtitle: 'Четыре проверяемых отчёта и контроль качества данных',
  theory: `
    <h3>Задача проекта</h3>
    <p>Соберите мини-версию итоговой работы: опишите структуру учебной базы, проверьте связи и качество данных, сформируйте три отчёта и объясните выводы. Это <b>собственное практическое задание</b> по темам итогового проекта.</p>
    <div class="note">📌 Для портфолио подготовьте README: бизнес-цель, период и метрики; ER-схему; список таблиц и ключей; SQL запросов; результаты отчётов; ограничения и выводы.</div>

    <h3>Четыре шага</h3>
    <ol>
      <li><b>Месячный отчёт:</b> выручка и число заказов за каждый месяц 2026 года, включая месяцы без заказов.</li>
      <li><b>Сегменты клиентов:</b> число клиентов, заказов и выручки по сегментам; клиенты без заказов должны остаться в отчёте.</li>
      <li><b>Категории товаров:</b> топ-3 категории по выручке с числом заказов и единиц товара.</li>
      <li><b>Контроль качества:</b> заказы без клиента, без позиций и с несовпадающей суммой.</li>
    </ol>

    <h3>Как проверять результат</h3>
    <ul>
      <li>Сравните общую выручку отчёта с <code>SUM(orders.total)</code>;</li>
      <li>Проверьте, что <code>COUNT(DISTINCT customer_id)</code> не завышает число клиентов из-за позиций;</li>
      <li>Для суммы позиций используйте <code>quantity * unit_price</code> и допустимое отклонение 0,01;</li>
      <li>Не путайте <code>user_events.user_id</code> с <code>customers.id</code>.</li>
    </ul>

    <h3>Развёртывание в PostgreSQL</h3>
    <p>В реальном проекте создают схему и таблицы в отдельной базе PostgreSQL, загружают данные из <code>.sql</code> или <code>.backup</code>, проверяют ограничения и создают представления. В браузерном тренажёре все объекты временные или существуют только в текущем подключении — это не постоянное развёртывание рабочей базы.</p>
  `,
  examples: [
    { title: 'Шаг 1 — каталог таблиц базы', sql: "SELECT name, type FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;" },
    { title: 'Шаг 1 — проверка ключевых связей', sql: "SELECT 'orders → customers' AS relation, COUNT(*) AS rows FROM orders o JOIN customers c ON c.id = o.customer_id UNION ALL SELECT 'order_items → orders', COUNT(*) FROM order_items i JOIN orders o ON o.id = i.order_id UNION ALL SELECT 'order_items → products', COUNT(*) FROM order_items i JOIN products p ON p.id = i.product_id;" },
    { title: 'Шаг 2 — месячный отчёт с календарём', sql: "WITH RECURSIVE months(month) AS (SELECT '2026-01-01' UNION ALL SELECT date(month, '+1 month') FROM months WHERE month < '2026-12-01'), monthly AS (SELECT substr(order_date, 1, 7) AS month, COUNT(*) AS orders, ROUND(SUM(total), 2) AS revenue FROM orders GROUP BY substr(order_date, 1, 7)) SELECT substr(m.month, 1, 7) AS month, COALESCE(x.orders, 0) AS orders, COALESCE(x.revenue, 0) AS revenue FROM months m LEFT JOIN monthly x ON x.month = substr(m.month, 1, 7) ORDER BY month;" },
    { title: 'Шаг 3 — отчёт по сегментам клиентов', sql: 'SELECT c.segment, COUNT(DISTINCT c.id) AS customers, COUNT(o.id) AS orders, ROUND(COALESCE(SUM(o.total), 0), 2) AS revenue FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.segment ORDER BY c.segment;' },
    { title: 'Шаг 4 — сводка проблем данных', sql: 'WITH checks AS (SELECT o.id, o.total, SUM(i.quantity * i.unit_price) AS items_total FROM orders o LEFT JOIN order_items i ON i.order_id = o.id GROUP BY o.id) SELECT (SELECT COUNT(*) FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL) AS orphan_orders, (SELECT COUNT(*) FROM checks WHERE items_total IS NULL) AS orders_without_items, (SELECT COUNT(*) FROM checks WHERE ABS(total - items_total) > 0.01) AS total_mismatches;' }
  ],
  task: {
    intro: 'Шаг 1 проекта: выведите отчёт за все 12 месяцев 2026 года. Столбцы <code>month</code> (ГГГГ-ММ), <code>orders</code> и <code>revenue</code>. Используйте рекурсивный календарь и CTE, чтобы месяцы без заказов получили нули. Сортировка по month.',
    starter: 'WITH RECURSIVE months(month) AS (\n  SELECT \'2026-01-01\'\n  UNION ALL\n  SELECT date(month, \'+1 month\') FROM months WHERE month < \'2026-12-01\'\n),\nmonthly AS (\n  SELECT substr(order_date, 1, 7) AS month,\n         COUNT(*) AS orders,\n         ROUND(SUM(total), 2) AS revenue\n  FROM orders GROUP BY substr(order_date, 1, 7)\n)\nSELECT substr(m.month, 1, 7) AS month,\n       COALESCE(x.orders, 0) AS orders,\n       COALESCE(x.revenue, 0) AS revenue\nFROM months m\n-- LEFT JOIN monthly и ORDER BY\n;',
    solution: 'WITH RECURSIVE months(month) AS (\n  SELECT \'2026-01-01\'\n  UNION ALL\n  SELECT date(month, \'+1 month\') FROM months WHERE month < \'2026-12-01\'\n),\nmonthly AS (\n  SELECT substr(order_date, 1, 7) AS month,\n         COUNT(*) AS orders,\n         ROUND(SUM(total), 2) AS revenue\n  FROM orders GROUP BY substr(order_date, 1, 7)\n)\nSELECT substr(m.month, 1, 7) AS month,\n       COALESCE(x.orders, 0) AS orders,\n       COALESCE(x.revenue, 0) AS revenue\nFROM months m\nLEFT JOIN monthly x ON x.month = substr(m.month, 1, 7)\nORDER BY month;',
    ordered: true,
    checkColumns: true,
    hint: 'Календарь months содержит 12 первых чисел месяца. monthly агрегирует заказы; LEFT JOIN сохраняет все месяцы, COALESCE подставляет нули.'
  },
  extraTasks: [
    {
      intro: 'Шаг 2 проекта: сводка по сегментам клиентов. Столбцы <code>segment</code>, <code>customers</code>, <code>orders</code>, <code>revenue</code>. Включите клиентов без заказов, отсортируйте по segment.',
      starter: 'SELECT c.segment,\n       COUNT(DISTINCT c.id) AS customers,\n       COUNT(o.id) AS orders,\n       COALESCE(SUM(o.total), 0) AS revenue\nFROM customers c\n-- LEFT JOIN orders и GROUP BY\nORDER BY c.segment;',
      solution: 'SELECT c.segment,\n       COUNT(DISTINCT c.id) AS customers,\n       COUNT(o.id) AS orders,\n       ROUND(COALESCE(SUM(o.total), 0), 2) AS revenue\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.segment\nORDER BY c.segment;',
      ordered: true,
      checkColumns: true,
      hint: 'LEFT JOIN сохраняет всех клиентов, COUNT(DISTINCT c.id) считает клиентов, COUNT(o.id) — только реальные заказы.'
    },
    {
      intro: 'Шаг 3 проекта: топ-3 категории товаров по выручке. Столбцы <code>category</code>, <code>orders</code>, <code>units</code>, <code>revenue</code>. Выручка позиции — quantity * unit_price. Сортировка по убыванию revenue.',
      starter: 'SELECT p.category,\n       COUNT(DISTINCT oi.order_id) AS orders,\n       SUM(oi.quantity) AS units,\n       SUM(oi.quantity * oi.unit_price) AS revenue\nFROM order_items oi\n-- JOIN products и GROUP BY\nORDER BY revenue DESC\nLIMIT 3;',
      solution: 'SELECT p.category,\n       COUNT(DISTINCT oi.order_id) AS orders,\n       SUM(oi.quantity) AS units,\n       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue\nFROM order_items oi\nJOIN products p ON p.id = oi.product_id\nGROUP BY p.category\nORDER BY revenue DESC\nLIMIT 3;',
      ordered: true,
      checkColumns: true,
      hint: 'JOIN products даёт категорию, COUNT(DISTINCT order_id) не считает один заказ несколько раз, SUM(quantity * unit_price) — выручку.'
    },
    {
      intro: 'Шаг 4 проекта: проверка качества. Выведите одну строку с полями <code>orphan_orders</code> (заказ без клиента), <code>orders_without_items</code> (заказ без позиций) и <code>total_mismatches</code> (сумма заказа отличается от суммы позиций больше чем на 0,01).',
      starter: 'WITH checks AS (\n  SELECT o.id, o.total, SUM(i.quantity * i.unit_price) AS items_total\n  FROM orders o LEFT JOIN order_items i ON i.order_id = o.id\n  GROUP BY o.id\n)\nSELECT 0 AS orphan_orders,\n       0 AS orders_without_items,\n       0 AS total_mismatches;',
      solution: 'WITH checks AS (\n  SELECT o.id, o.total, SUM(i.quantity * i.unit_price) AS items_total\n  FROM orders o LEFT JOIN order_items i ON i.order_id = o.id\n  GROUP BY o.id\n)\nSELECT\n  (SELECT COUNT(*) FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL) AS orphan_orders,\n  (SELECT COUNT(*) FROM checks WHERE items_total IS NULL) AS orders_without_items,\n  (SELECT COUNT(*) FROM checks WHERE ABS(total - items_total) > 0.01) AS total_mismatches;',
      checkColumns: true,
      hint: 'orphan_orders ищется антиджойном orders LEFT JOIN customers. orders_without_items — items_total IS NULL, total_mismatches — ABS(total - items_total) > 0.01.'
    }
  ],
  quiz: [
    { q: 'С чего начинают итоговый аналитический проект?', options: ['С создания индекса на все столбцы', 'С бизнес-цели, метрик, периода и модели данных', 'С удаления лишних таблиц', 'С выбора цвета отчёта'], answer: 1, explain: 'Сначала согласуют цель, метрики и структуру данных, затем пишут запросы.' },
    { q: 'Как включить в месячный отчёт месяцы без заказов?', options: ['INNER JOIN с orders', 'Рекурсивный календарь и LEFT JOIN', 'Удалить такие месяцы', 'COUNT(*) без GROUP BY'], answer: 1, explain: 'Календарь задаёт все месяцы, LEFT JOIN сохраняет их даже при отсутствии заказов.' },
    { q: 'Зачем LEFT JOIN customers в отчёте клиентов?', options: ['Чтобы исключить клиентов без заказов', 'Чтобы сохранить клиентов без заказов', 'Чтобы создать внешний ключ', 'Чтобы ускорить все запросы'], answer: 1, explain: 'LEFT JOIN сохраняет строки customers даже без совпадения в orders.' },
    { q: 'Как проверить сумму заказа по позициям?', options: ['SUM(quantity * unit_price)', 'COUNT(products)', 'MAX(customer_id)', 'SUM(user_events.id)'], answer: 0, explain: 'Сумма позиции — количество на цену; её сравнивают с orders.total с допустимым отклонением.' }
  ]
});

LESSONS.push({
  id: 'sqlproject',
  num: '▣',
  title: 'SQL и итоговый проект',
  subtitle: 'PostgreSQL/DBeaver и план итоговой работы',
  type: 'program',
  theory: `
    <p>Ниже — собственный конспект по темам курса «SQL и получение данных»: карта тем, различия диалектов PostgreSQL/SQLite и структура итоговой работы.</p>
    <div class="note">📚 Для ориентира программа описывает 2 месяца обучения, 20 часов теории и 32 часа практики, 6 комплексных работ и итоговый проект «Развёртывание и анализ баз данных». Ниже — независимые материалы ACADEM_SQL по этим темам.</div>

    <h3>Программа → уроки ACADEM_SQL</h3>
    <div class="table-wrap"><table>
      <tr><th>Тема программы</th><th>Где закреплено на сайте</th></tr>
      <tr><td>SELECT, алиасы, WHERE, ORDER BY, LIMIT/OFFSET, DISTINCT, NULL, LIKE</td><td><a href="#/lesson/l1">l1</a>, <a href="#/lesson/l2">l2</a>, <a href="#/lesson/l3">l3</a>, <a href="#/lesson/l15func">l15func</a></td></tr>
      <tr><td>Типы данных, даты, агрегация, GROUP BY, CASE</td><td><a href="#/lesson/l4">l4</a>, <a href="#/lesson/l7">l7</a>, <a href="#/lesson/l9">l9</a>, <a href="#/lesson/l15func">l15func</a></td></tr>
      <tr><td>LEFT/RIGHT/INNER/FULL/CROSS JOIN, подзапросы</td><td><a href="#/lesson/l5">l5</a>–<a href="#/lesson/l6">l6</a></td></tr>
      <tr><td>UNION, EXCEPT, INTERSECT</td><td><a href="#/lesson/l11set">l11set</a></td></tr>
      <tr><td>DDL/DML, ограничения, внешние ключи</td><td><a href="#/lesson/l12dml">l12dml</a>, <a href="#/lesson/l13erd">l13erd</a></td></tr>
      <tr><td>Оконные функции, CTE, рекурсия, GENERATE_SERIES, каталоги</td><td><a href="#/lesson/l6">l6</a>, <a href="#/lesson/l16cte">l16cte</a></td></tr>
      <tr><td>VIEW, MATERIALIZED VIEW, EXPLAIN ANALYZE</td><td><a href="#/lesson/l14view">l14view</a>, <a href="#/lesson/l18perf">l18perf</a></td></tr>
      <tr><td>JSON и ARRAY</td><td><a href="#/lesson/l17json">l17json</a></td></tr>
      <tr><td>Итоговый проект: структура БД, бизнес-задачи, отчёты</td><td><a href="#/lesson/l19project">l19project</a></td></tr>
    </table></div>

    <h3>PostgreSQL и DBeaver: практический чек-лист</h3>
    <p>Минимальная схема локальной базы можно создать так (выполняется в PostgreSQL, не в браузере):</p>
    <pre><code>-- PostgreSQL
CREATE DATABASE sql_course;
-- Затем подключитесь к sql_course через DBeaver:
CREATE SCHEMA analytics;</code></pre>
    <p>Для резервной копии в терминале с подходящими правами PostgreSQL:</p>
    <pre><code>pg_dump -U postgres -d sql_course -F custom -f academy.backup
pg_restore -U postgres -d sql_course academy.backup</code></pre>
    <ol>
      <li>Установите PostgreSQL и DBeaver, создайте локальное подключение и отдельную учебную базу.</li>
      <li>Создайте schema, таблицы, первичные и внешние ключи; проверьте ER-связи до загрузки данных.</li>
      <li>Загрузите данные из <code>.sql</code> или восстановите <code>.backup</code>; убедитесь, что все ограничения выполнены.</li>
      <li>Посмотрите метаданные через <code>information_schema</code> и <code>pg_catalog</code>.</li>
      <li>Сохраните SQL скриптов и README с командами развёртывания; не публикуйте пароли и реальные данные.</li>
    </ol>

    <h3>Различия диалектов</h3>
    <div class="table-wrap"><table>
      <tr><th>PostgreSQL</th><th>SQLite в браузере</th></tr>
      <tr><td>GENERATE_SERIES</td><td>Рекурсивный CTE — <a href="#/lesson/l16cte">l16cte</a></td></tr>
      <tr><td>MATERIALIZED VIEW + REFRESH</td><td>Временная таблица как снапшот — <a href="#/lesson/l18perf">l18perf</a></td></tr>
      <tr><td>EXPLAIN ANALYZE</td><td>EXPLAIN QUERY PLAN — <a href="#/lesson/l18perf">l18perf</a></td></tr>
      <tr><td>JSONB, ARRAY, unnest</td><td>JSON1 и json_each — <a href="#/lesson/l17json">l17json</a></td></tr>
    </table></div>

    <h3>Как использовать ИИ безопасно</h3>
    <ul>
      <li>Попросите объяснить план запроса или найти ошибку, а не копируйте ответ без проверки;</li>
      <li>Всегда запускайте SQL на тестовых данных и сверяйте результат с ручным расчётом;</li>
      <li>Не отправляйте в сторонние сервисы пароли, персональные или конфиденциальные данные;</li>
      <li>Проверяйте, соответствует ли запрос бизнес-логике и периоду отчёта.</li>
    </ul>

    <h3>Дополнительные модули программы</h3>
    <ul>
      <li><b>AI-ассистенты и n8n:</b> автоматическая подготовка отчёта, отправка результата и уведомления;</li>
      <li><b>Анализ текстов:</b> краткое содержание отзывов, поиск тем и идей для продукта;</li>
      <li><b>Excel и интеграции:</b> выгрузка данных, объединение таблиц и передача результата в отчёт;</li>
      <li><b>Генерация SQL и очистка данных:</b> помощь с черновиком запроса, но обязательна ручная проверка логики.</li>
    </ul>
    <p>Эти темы выходят за рамки браузерного SQL-тренажёра: для них нужны отдельные инструменты и тестовые данные.</p>

    <h3>Итоговая работа: структура кейса</h3>
    <ol>
      <li>Бизнес-цель и метрики;</li>
      <li>ERD, таблицы, ключи и ограничения;</li>
      <li>Проверка качества и полноты данных;</li>
      <li>SQL и результаты трёх отчётов;</li>
      <li>Выводы, ограничения и README для портфолио.</li>
    </ol>
    <p>Практические шаги проекта уже встроены в <a href="#/lesson/l19project">урок 20</a> с автопроверкой.</p>
  `,
  quiz: [
    { q: 'Где на сайте разобраны рекурсия и GENERATE_SERIES?', options: ['l16cte', 'l1', 'l12dml', 'resources'], answer: 0, explain: 'В уроке l16cte показаны рекурсивный CTE и PostgreSQL GENERATE_SERIES.' },
    { q: 'Что нужно сделать с MATERIALIZED VIEW после изменения данных?', options: ['Ничего', 'Обновить через REFRESH MATERIALIZED VIEW', 'Удалить исходные таблицы', 'Создать ARRAY'], answer: 1, explain: 'Материализованное представление хранит результат, поэтому после изменений данных его нужно обновить.' },
    { q: 'Чем EXPLAIN ANALYZE отличается от EXPLAIN QUERY PLAN?', options: ['Ничем', 'В PostgreSQL ANALYZE дополнительно выполняет запрос и собирает статистику', 'QUERY PLAN всегда быстрее для записи', 'Это разные языки'], answer: 1, explain: 'ANALYZE показывает фактическое выполнение; в SQLite EXPLAIN QUERY PLAN показывает план без выполнения запроса.' },
    { q: 'Что должно быть первым разделом итогового кейса?', options: ['Секретный ключ', 'Бизнес-цель, метрики и модель данных', 'Список установленных программ', 'Цвета графиков'], answer: 1, explain: 'Сначала описывают цель, метрики, период и структуру данных.' }
  ]
});
