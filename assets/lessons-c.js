/* ACADEM_SQL — новые уроки: SET, DML, ERD, VIEW и функции.
   Номера продолжают существующий урок l11 («Стройка»), поэтому начинаются с 12. */

LESSONS.push({
  id: 'l11set',
  num: 12,
  title: 'UNION, UNION ALL, INTERSECT, EXCEPT',
  subtitle: 'Объединяем результаты запросов и сравниваем множества',
  theory: `
    <h3>Зачем объединять результаты</h3>
    <p>Иногда нужно получить один список из двух выборок: например, клиенты и сотрудники, города опта и розницы. SET-операторы объединяют результаты двух <code>SELECT</code>, не изменяя исходные таблицы.</p>

    <h3>UNION и UNION ALL</h3>
    <p>У каждого <code>SELECT</code> должно быть одинаковое число столбцов и совместимые типы. Имена столбцов в результате берутся из первого <code>SELECT</code>. <code>ORDER BY</code> пишется один раз в конце и относится ко всему объединению.</p>
    <p><code>UNION</code> убирает дубли, а <code>UNION ALL</code> оставляет все строки, включая повторы, и работает быстрее.</p>
    <pre><code>SELECT name FROM customers
UNION ALL
SELECT name FROM employees
ORDER BY name;</code></pre>

    <h3>INTERSECT и EXCEPT</h3>
    <p><code>INTERSECT</code> возвращает строки, которые есть в обоих результатах. <code>EXCEPT</code> возвращает строки первого запроса, которых нет во втором.</p>
    <p>В MySQL этих операторов нет до версии 8.0.31 — там их заменяют через <code>JOIN</code> или <code>EXISTS</code>.</p>

    <h3>Сколько строк в объединении</h3>
    <p>Результат объединения можно считать как производную таблицу:</p>
    <pre><code>SELECT COUNT(*)
FROM (SELECT ... UNION SELECT ...) AS t;</code></pre>
  `,
  examples: [
    { title: 'Клиенты и сотрудники в одном списке (UNION)', sql: 'SELECT name FROM customers UNION SELECT name FROM employees ORDER BY name;' },
    { title: 'UNION ALL не убирает повторы', sql: "SELECT 'Клиент' AS source, name FROM customers WHERE city = 'Москва' UNION ALL SELECT 'Сотрудник', name FROM employees WHERE department_id = 1 ORDER BY source, name;" },
    { title: 'Города, где есть и опт, и розница (INTERSECT)', sql: "SELECT city FROM customers WHERE segment = 'Опт' INTERSECT SELECT city FROM customers WHERE segment = 'Розница' ORDER BY city;" },
    { title: 'Города, где есть опт, но нет розницы (EXCEPT)', sql: "SELECT city FROM customers WHERE segment = 'Опт' EXCEPT SELECT city FROM customers WHERE segment = 'Розница' ORDER BY city;" },
    { title: 'Все города клиентов без повторов (UNION)', sql: "SELECT city FROM customers WHERE segment = 'Опт' UNION SELECT city FROM customers WHERE segment = 'Розница' ORDER BY city;" },
    { title: 'Дубли в UNION ALL', sql: "SELECT name, price FROM products WHERE category = 'Электроника' UNION ALL SELECT name, price FROM products WHERE price > 20000 ORDER BY price DESC;" }
  ],
  task: {
    intro: 'Найдите города, где есть и оптовые, и розничные клиенты. Выведите один столбец <code>city</code>, по алфавиту. Используйте <code>INTERSECT</code>.',
    starter: "SELECT city FROM customers WHERE segment = 'Опт'\n-- добавьте INTERSECT и вторую выборку\n\nORDER BY city;",
    solution: "SELECT city FROM customers WHERE segment = 'Опт'\nINTERSECT\nSELECT city FROM customers WHERE segment = 'Розница'\nORDER BY city;",
    ordered: true,
    hint: 'INTERSECT ставится между двумя SELECT с одинаковым числом столбцов. ORDER BY — один раз в конце.'
  },
  quiz: [
    { q: 'Чем UNION отличается от UNION ALL?', options: ['UNION убирает дубли, UNION ALL оставляет все строки', 'UNION работает быстрее', 'UNION ALL сортирует результат', 'Отличий нет'], answer: 0, explain: 'UNION сравнивает строки и убирает дубли, UNION ALL просто склеивает результаты и потому быстрее.' },
    { q: 'Сколько столбцов должно быть в каждом SELECT при UNION?', options: ['Любое количество', 'Одинаковое в обоих запросах', 'Только один', 'Два'], answer: 1, explain: 'UNION требует одинакового числа столбцов и совместимых типов.' },
    { q: 'Куда ставить ORDER BY при объединении?', options: ['В каждый SELECT', 'Один раз в конце — он сортирует весь результат', 'ORDER BY с UNION не работает', 'В первый SELECT'], answer: 1, explain: 'ORDER BY пишется один раз после последнего SELECT и сортирует всё объединение.' },
    { q: 'Что вернёт INTERSECT?', options: ['Все строки обоих запросов', 'Строки, которые есть в обоих результатах', 'Строки первого запроса, которых нет во втором', 'Только уникальные строки первого запроса'], answer: 1, explain: 'INTERSECT оставляет общие строки; EXCEPT — строки первого запроса без второго.' }
  ]
});

LESSONS.push({
  id: 'l12dml',
  num: 13,
  title: 'DDL и DML: CREATE, INSERT, UPDATE, DELETE',
  subtitle: 'Как создают таблицы и меняют данные; чем опасен UPDATE без WHERE',
  theory: `
    <h3>DDL, DML, DQL</h3>
    <p><b>DDL</b> — <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code> — меняет структуру базы. <b>DML</b> — <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code> — меняет данные. <b>DQL</b> — <code>SELECT</code> — читает данные. <b>TCL</b> — <code>COMMIT</code> и <code>ROLLBACK</code> — фиксирует или отменяет изменения транзакции.</p>

    <h3>CREATE TABLE</h3>
    <p>В SQLite используют типы <code>INTEGER</code>, <code>TEXT</code> и <code>REAL</code>. <code>PRIMARY KEY</code> задаёт уникальный идентификатор, <code>NOT NULL</code> запрещает пустое значение, <code>DEFAULT</code> задаёт значение по умолчанию.</p>
    <pre><code>CREATE TABLE audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  note TEXT NOT NULL,
  done INTEGER DEFAULT 0
);</code></pre>
    <p><code>AUTOINCREMENT</code> в SQLite возможен только для <code>INTEGER PRIMARY KEY AUTOINCREMENT</code>.</p>

    <h3>INSERT</h3>
    <p><code>INSERT INTO t (cols) VALUES (...), (...);</code> добавляет несколько строк. <code>INSERT INTO t SELECT ...</code> копирует результат запроса в таблицу.</p>
    <pre><code>INSERT INTO audit (id, note) VALUES (1, 'первый'), (2, 'второй');
INSERT INTO audit (note) SELECT name FROM customers;</code></pre>

    <h3>UPDATE</h3>
    <p><code>UPDATE t SET col = value WHERE ...;</code> меняет только строки с условием. Без <code>WHERE</code> меняются <b>ВСЕ строки</b>. Правило: сначала <code>SELECT</code> с тем же <code>WHERE</code>, потом <code>UPDATE</code>.</p>
    <pre><code>SELECT * FROM audit WHERE id = 1;
UPDATE audit SET note = 'изменено' WHERE id = 1;</code></pre>

    <h3>DELETE и DROP</h3>
    <p><code>DELETE FROM t WHERE ...</code> удаляет строки; без <code>WHERE</code> — все строки. <code>DROP TABLE</code> удаляет таблицу целиком, включая структуру. В SQLite нет <code>TRUNCATE</code>. <code>ALTER TABLE ... ADD COLUMN</code> добавляет столбец.</p>
    <pre><code>DELETE FROM audit WHERE id = 2;
ALTER TABLE audit ADD COLUMN done INTEGER DEFAULT 0;
DROP TABLE audit;</code></pre>

    <h3>Транзакции</h3>
    <p><code>BEGIN</code> начинает транзакцию, <code>COMMIT</code> фиксирует изменения, <code>ROLLBACK</code> отменяет их.</p>
    <pre><code>BEGIN;
UPDATE audit SET note = 'тест' WHERE id = 1;
ROLLBACK;</code></pre>

    <h3>В этом учебнике</h3>
    <p>Примеры работают с временными таблицами <code>CREATE TEMP TABLE</code>. Изменения основной учебной базы можно отменить кнопкой <b>«Сбросить базу»</b> в песочнице.</p>
  `,
  examples: [
    { title: 'CREATE TEMP TABLE + INSERT', sql: "DROP TABLE IF EXISTS temp.audit;\nCREATE TEMP TABLE audit (id INTEGER PRIMARY KEY, note TEXT);\nINSERT INTO audit (id, note) VALUES (1, 'первый'), (2, 'второй');\nSELECT * FROM audit ORDER BY id;" },
    { title: 'UPDATE по условию', sql: "DROP TABLE IF EXISTS temp.audit;\nCREATE TEMP TABLE audit (id INTEGER PRIMARY KEY, note TEXT);\nINSERT INTO audit VALUES (1, 'первый'), (2, 'второй');\nUPDATE audit SET note = 'изменено' WHERE id = 1;\nSELECT * FROM audit ORDER BY id;" },
    { title: 'DELETE по условию', sql: "DROP TABLE IF EXISTS temp.audit;\nCREATE TEMP TABLE audit (id INTEGER PRIMARY KEY, note TEXT);\nINSERT INTO audit VALUES (1, 'первый'), (2, 'второй');\nDELETE FROM audit WHERE id = 2;\nSELECT * FROM audit ORDER BY id;" },
    { title: 'CREATE TABLE AS SELECT: копия по условию', sql: 'DROP TABLE IF EXISTS temp.big_orders;\nCREATE TEMP TABLE big_orders AS SELECT id, customer_id, total FROM orders WHERE total > 100000;\nSELECT COUNT(*) AS big_orders_count FROM temp.big_orders;' },
    { title: 'ALTER TABLE: добавить столбец', sql: "DROP TABLE IF EXISTS temp.audit;\nCREATE TEMP TABLE audit (id INTEGER PRIMARY KEY, note TEXT);\nINSERT INTO audit VALUES (1, 'первый');\nALTER TABLE audit ADD COLUMN done INTEGER DEFAULT 0;\nSELECT * FROM audit;" }
  ],
  task: {
    intro: 'Создайте временную таблицу <code>temp.vip</code> с одним столбцом <code>name</code>, заполните её именами клиентов сегмента «Опт» через <code>INSERT ... SELECT</code> и выведите все строки: один столбец <code>name</code>, по алфавиту. Начните с <code>DROP TABLE IF EXISTS temp.vip;</code>.',
    starter: "DROP TABLE IF EXISTS temp.vip;\nCREATE TEMP TABLE vip (\n  name TEXT\n);\n-- INSERT INTO vip (name) SELECT ...\n\n-- SELECT name FROM vip ORDER BY name;",
    solution: "DROP TABLE IF EXISTS temp.vip;\nCREATE TEMP TABLE vip (name TEXT);\nINSERT INTO vip (name) SELECT name FROM customers WHERE segment = 'Опт';\nSELECT name FROM vip ORDER BY name;",
    ordered: true,
    hint: "INSERT INTO vip (name) SELECT name FROM customers WHERE segment = 'Опт'; затем SELECT name FROM vip ORDER BY name;"
  },
  quiz: [
    { q: 'Какой оператор относится к DDL?', options: ['INSERT', 'UPDATE', 'CREATE TABLE', 'SELECT'], answer: 2, explain: 'DDL меняет структуру: CREATE, ALTER, DROP.' },
    { q: 'Что сделает DELETE FROM orders; без WHERE?', options: ['Удалит одну строку', 'Удалит все строки таблицы', 'Ошибка синтаксиса', 'Удалит таблицу'], answer: 1, explain: 'DELETE без WHERE удаляет все строки; поэтому сначала проверяют SELECT с тем же условием.' },
    { q: 'Чем DROP TABLE отличается от DELETE FROM?', options: ['Ничем', 'DROP удаляет таблицу целиком — структуру и данные; DELETE — только строки', 'DELETE удаляет таблицу, DROP — строки', 'DROP работает только с VIEW'], answer: 1, explain: 'DROP TABLE стирает таблицу и её структуру; DELETE удаляет строки, таблица остаётся.' },
    { q: 'Как не потерять данные при UPDATE?', options: ['UPDATE без WHERE', 'Сначала выполнить SELECT с тем же WHERE, потом UPDATE ... WHERE ...', 'Всегда использовать DELETE', 'Выполнять UPDATE дважды'], answer: 1, explain: 'UPDATE без WHERE меняет все строки — привычка проверять выборку с тем же условием спасает данные.' }
  ]
});

LESSONS.push({
  id: 'l13erd',
  num: 14,
  title: 'Проектирование БД: ключи, связи, ER-модель, нормализация',
  subtitle: 'Как данные раскладывают по таблицам и почему это важно аналитику',
  theory: `
    <h3>Зачем модель данных</h3>
    <p>Модель данных показывает, какие таблицы хранятся в базе и как они связаны. Если хранить всё в одной таблице, появляются дубли и аномалии: одно и то же значение клиента приходится менять в многих строках, а часть данных может остаться прежней.</p>

    <h3>Ключи</h3>
    <ul>
      <li><b>PRIMARY KEY</b> — первичный ключ, уникально идентифицирует строку;</li>
      <li><b>FOREIGN KEY</b> — внешний ключ, ссылается на ключ родительской таблицы;</li>
      <li><b>составной ключ</b> — несколько столбцов вместе однозначно идентифицируют строку;</li>
      <li><b>суррогатный id</b> — искусственный идентификатор, а <b>естественный ключ</b> — существующие данные, например номер документа.</li>
    </ul>

    <h3>Связи</h3>
    <p>Связь <b>1:1</b> связывает одну строку с одной, <b>1:N</b> — одну с несколькими, <b>M:N</b> — несколько строк с несколькими и обычно требует таблицы-связки.</p>
    <ul>
      <li><code>customers 1:N orders</code>;</li>
      <li><code>orders 1:N order_items</code>;</li>
      <li><code>products 1:N order_items</code>;</li>
      <li><code>departments 1:N employees</code>;</li>
      <li><code>employees.manager_id → employees.id</code> — self-связь.</li>
    </ul>
    <p>М:N «заказы ↔ товары» реализована через таблицу-связку <code>order_items</code>: каждая её строка связывает один заказ и один товар.</p>

    <h3>ER-диаграмма «Академии»</h3>
    <div class="table-wrap"><table>
      <tr><th>От</th><th>К</th><th>Тип связи</th></tr>
      <tr><td>customers</td><td>orders</td><td>1:N</td></tr>
      <tr><td>orders</td><td>order_items</td><td>1:N</td></tr>
      <tr><td>products</td><td>order_items</td><td>1:N</td></tr>
      <tr><td>departments</td><td>employees</td><td>1:N</td></tr>
      <tr><td>employees</td><td>employees</td><td>1:N (manager_id)</td></tr>
    </table></div>

    <h3>Нормализация</h3>
    <ul>
      <li><b>1NF</b> — атомарные значения и отсутствие повторяющихся групп;</li>
      <li><b>2NF</b> — нет частичной зависимости от составного ключа;</li>
      <li><b>3NF</b> — нет транзитивных зависимостей: в <code>orders</code> храним только <code>customer_id</code>, а не имя и город клиента;</li>
      <li><b>BCNF</b> — усиление 3NF: детерминатор должен быть суперключом.</li>
    </ul>
    <p>Плохая таблица заказов могла бы выглядеть так: <code>(номер, имя клиента, город, товар, кол-во)</code>. Её лучше разложить на <code>customers</code>, <code>orders</code>, <code>products</code> и <code>order_items</code>, оставив в заказе только внешние ключи.</p>
    <div class="note">💡 Витрины для аналитики часто денормализуют сознательно — ради скорости чтения. Это осознанное решение, а не отказ от нормализации в исходной базе.</div>

    <h3>Как это спрашивают</h3>
    <ul>
      <li>Что такое нормализация и зачем нужна 3NF?</li>
      <li>Какой пример M:N вы знаете?</li>
      <li>Чем PRIMARY KEY отличается от FOREIGN KEY?</li>
    </ul>
  `,
  examples: [
    { title: 'Внешние ключи таблицы orders (PRAGMA foreign_key_list)', sql: 'PRAGMA foreign_key_list(orders);' },
    { title: 'Структура таблицы order_items (PRAGMA table_info)', sql: 'PRAGMA table_info(order_items);' },
    { title: 'Таблица-связка M:N: order_items → products', sql: 'SELECT oi.order_id, oi.product_id, p.name AS product, oi.quantity FROM order_items oi JOIN products p ON p.id = oi.product_id ORDER BY oi.order_id, oi.id LIMIT 10;' },
    { title: 'Проверка связей: заказы без клиента', sql: 'SELECT COUNT(*) AS orphan_orders FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL;' },
    { title: 'Денормализация: данные клиента дублируются в каждом заказе', sql: 'WITH bad AS (SELECT o.id AS order_id, c.name AS customer_name, c.city AS customer_city, o.total FROM orders o JOIN customers c ON c.id = o.customer_id) SELECT COUNT(*) AS rows_total, COUNT(DISTINCT order_id) AS orders, COUNT(DISTINCT customer_name) AS customers FROM bad;' }
  ],
  task: {
    intro: 'Выведите внешние ключи таблицы <code>order_items</code>: три столбца <code>ref_table</code> (таблица, на которую ссылается ключ), <code>fk_column</code> (столбец в order_items) и <code>ref_column</code> (столбец родительской таблицы). Используйте табличную функцию <code>pragma_foreign_key_list(\'order_items\')</code>. Отсортируйте по ref_table.',
    starter: "SELECT \"table\" AS ref_table,\n       \"from\" AS fk_column,\n       \"to\" AS ref_column\nFROM pragma_foreign_key_list('order_items')\n-- добавьте сортировку\n;",
    solution: "SELECT \"table\" AS ref_table, \"from\" AS fk_column, \"to\" AS ref_column\nFROM pragma_foreign_key_list('order_items')\nORDER BY ref_table;",
    ordered: true,
    hint: 'Имена столбцов в результате PRAGMA — «table», «from», «to»; в двойных кавычках, потому что from — ключевое слово. Сортировка: ORDER BY ref_table.'
  },
  quiz: [
    { q: 'Что такое первичный ключ (PRIMARY KEY)?', options: ['Столбец или набор столбцов, уникально идентифицирующий строку', 'Столбец, который ссылается на другую таблицу', 'Любой текстовый столбец', 'Индекс для сортировки'], answer: 0, explain: 'PRIMARY KEY однозначно идентифицирует строку, а FOREIGN KEY ссылается на ключ родительской таблицы.' },
    { q: 'Как в «Академии» реализована связь M:N между заказами и товарами?', options: ['Одним столбцом в orders', 'Таблицей-связкой order_items', 'Через employees', 'Внешним ключом в products'], answer: 1, explain: 'Каждая строка order_items связывает один заказ и один товар — классическая таблица-связка M:N.' },
    { q: 'Что требует третья нормальная форма (3NF)?', options: ['Атомарные значения в каждом столбце', 'Отсутствие транзитивных зависимостей: неключевые столбцы зависят только от ключа', 'Один столбец в таблице', 'Обязательный суррогатный ключ'], answer: 1, explain: '1NF — атомарность, 2NF — нет частичной зависимости, 3NF — нет зависимости неключевых полей друг от друга.' },
    { q: 'Зачем в orders хранится customer_id, а не имя и город клиента?', options: ['Так короче запрос', 'Чтобы не дублировать данные клиента и не допускать противоречий при изменении', 'Чтобы было больше столбцов', 'Это требование SQLite'], answer: 1, explain: 'customer_id устраняет дублирование данных клиента и противоречия при его изменении.' }
  ]
});

LESSONS.push({
  id: 'l14view',
  num: 15,
  title: 'VIEW и индексы: ускоряем и упрощаем запросы',
  subtitle: 'Сохранённые запросы и зачем базе индексы',
  theory: `
    <h3>VIEW — сохранённый запрос</h3>
    <p><b>VIEW</b> — это сохранённое имя запроса. Он удобен, когда нужно повторно использовать сложный SELECT, скрыть структуру таблиц или ограничить доступ к отдельным полям.</p>
    <pre><code>CREATE VIEW name AS SELECT ...;
SELECT * FROM name;
DROP VIEW name;</code></pre>
    <p>Своих данных VIEW не хранит: при обращении к нему база подставляет актуальные данные из исходных таблиц. Поэтому после изменения данных результат представления будет актуальным без отдельного обновления.</p>
    <p>Для песочницы используйте временное представление: <code>CREATE TEMP VIEW name AS SELECT ...;</code>. Оно существует только в текущем соединении и не загрязняет основную схему.</p>

    <h3>Индекс — оглавление таблицы</h3>
    <p>Индекс похож на оглавление книги: база может быстрее найти нужные строки, не просматривая всю таблицу.</p>
    <pre><code>CREATE INDEX idx ON table(col);
DROP INDEX idx;</code></pre>
    <ul>
      <li>Уникальный индекс создаётся командой <code>CREATE UNIQUE INDEX</code> и дополнительно требует уникальности значений.</li>
      <li>Составной индекс включает несколько столбцов; порядок столбцов в нем важен.</li>
      <li><code>PRIMARY KEY</code> индексируется автоматически.</li>
    </ul>
    <p>Индекс ускоряет <code>WHERE</code>, <code>JOIN</code> и <code>ORDER BY</code> по индексированным столбцам. Минусы — дополнительное место на диске и замедление <code>INSERT</code>, <code>UPDATE</code> и <code>DELETE</code>, потому что индекс нужно обновлять вместе с данными.</p>

    <h3>EXPLAIN QUERY PLAN</h3>
    <p><code>EXPLAIN QUERY PLAN</code> показывает план выполнения запроса. <code>SCAN</code> означает перебор таблицы, а <code>SEARCH ... USING INDEX</code> — поиск через индекс.</p>
    <pre><code>EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 5;</code></pre>
    <p>Чтобы проверить, сработал ли индекс, сравните план до и после его создания: в плане должно появиться <code>SEARCH</code> с названием индекса.</p>

    <h3>Когда индекс не нужен или вреден</h3>
    <ul>
      <li>Маленькие таблицы: перебор может быть дешевле, чем поддержка индекса.</li>
      <li>Частая запись: каждый <code>INSERT</code>, <code>UPDATE</code> и <code>DELETE</code> требует обновления индекса.</li>
      <li>Низкая селективность: если индексированная колонка содержит мало различных значений, поиск может не дать преимущества.</li>
    </ul>
    <div class="note">ℹ️ Индекс из примера 4 создаётся в основной учебной базе и живёт до кнопки «Сбросить базу»; пример 5 удаляет его обратно.</div>
  `,
  examples: [
    { title: 'VIEW: сводка по статусам заказов', sql: 'DROP VIEW IF EXISTS temp.v_status; CREATE TEMP VIEW v_status AS SELECT status, COUNT(*) AS cnt, ROUND(SUM(total)) AS revenue FROM orders GROUP BY status; SELECT * FROM v_status ORDER BY cnt DESC;' },
    { title: 'VIEW поверх JOIN: клиенты и суммы их заказов', sql: 'DROP VIEW IF EXISTS temp.v_customer_spend; CREATE TEMP VIEW v_customer_spend AS SELECT c.name AS name, COUNT(o.id) AS orders, COALESCE(SUM(o.total), 0) AS spent FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id; SELECT * FROM v_customer_spend ORDER BY spent DESC LIMIT 5;' },
    { title: 'EXPLAIN QUERY PLAN до индекса: SCAN orders', sql: 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 5;' },
    { title: 'Создаём индекс и проверяем план: SEARCH', sql: 'CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id); EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 5;' },
    { title: 'Удаляем индекс', sql: 'DROP INDEX IF EXISTS idx_orders_customer;' }
  ],
  task: {
    intro: 'Создайте временное представление (VIEW) <code>v_top</code> со столбцами <code>name</code> и <code>spent</code> — имя клиента и сумма его заказов (0 у клиентов без заказов). Затем выведите из него клиентов с <code>spent &gt; 100000</code>, по убыванию spent. Столбцы результата: name, spent.',
    starter: "DROP VIEW IF EXISTS temp.v_top;\nCREATE TEMP VIEW v_top AS\n  SELECT c.name AS name, -- допишите сумму заказов\n         0 AS spent\n  FROM customers c\n-- JOIN и GROUP BY\n;\n\nSELECT name, spent FROM v_top WHERE spent > 100000 ORDER BY spent DESC;",
    solution: "DROP VIEW IF EXISTS temp.v_top;\nCREATE TEMP VIEW v_top AS\n  SELECT c.name AS name, COALESCE(SUM(o.total), 0) AS spent\n  FROM customers c\n  LEFT JOIN orders o ON o.customer_id = c.id\n  GROUP BY c.id;\n\nSELECT name, spent FROM v_top WHERE spent > 100000 ORDER BY spent DESC;",
    ordered: true,
    hint: 'Внутри VIEW: LEFT JOIN orders, GROUP BY c.id, COALESCE(SUM(o.total), 0) — чтобы клиенты без заказов получили 0. Затем обычный SELECT ... WHERE spent > 100000 ORDER BY spent DESC.'
  },
  quiz: [
    { q: 'Хранит ли VIEW собственные данные?', options: ['Да, копию таблиц', 'Нет, это сохранённый запрос — данные берутся из таблиц при обращении', 'Только для чтения', 'Только индексы'], answer: 1, explain: 'VIEW — сохранённый запрос: данные берутся из исходных таблиц при каждом обращении.' },
    { q: 'Что ускоряет индекс?', options: ['Все запросы подряд', 'Поиск, соединение и сортировку по индексированным столбцам', 'Вставку строк', 'Размер базы'], answer: 1, explain: 'Индекс помогает поиск, JOIN и сортировку по его столбцам, но не ускоряет все запросы.' },
    { q: 'Когда индекс скорее вредит?', options: ['Большая таблица и частый поиск по колонке', 'Маленькая таблица или частая запись (INSERT/UPDATE/DELETE)', 'Сортировка по колонке', 'JOIN по колонке'], answer: 1, explain: 'Каждое изменение таблицы требует обновить и индекс; на маленьких таблицах перебор дешевле.' },
    { q: 'Что показывает EXPLAIN QUERY PLAN?', options: ['Сколько строк в таблице', 'План выполнения: SCAN (перебор) или SEARCH USING INDEX', 'Список пользователей', 'Ошибки синтаксиса'], answer: 1, explain: 'EXPLAIN QUERY PLAN показывает план SQLite: SCAN — перебор, SEARCH USING INDEX — поиск через индекс.' }
  ]
});

LESSONS.push({
  id: 'l15func',
  num: 16,
  title: 'Числа, строки, CAST и LIMIT/OFFSET',
  subtitle: 'Полезные функции для отчётов и постраничный вывод',
  theory: `
    <h3>Числовые функции</h3>
    <p><code>ROUND(x, n)</code> округляет число до <code>n</code> знаков, <code>ABS(x)</code> возвращает модуль, а <code>CAST(x AS INTEGER)</code> преобразует значение в целое число. Остаток от деления получают через <code>x % y</code>.</p>
    <pre><code>SELECT ROUND(3.14159, 2), ABS(-5), CAST(7.9 AS INTEGER);
SELECT 10 % 3;
SELECT 100.0 * a / b;</code></pre>
    <p>Для дробного деления используйте десятичное число, например <code>100.0 * a / b</code>: если оба операнда целые, деление может быть целочисленным.</p>

    <h3>Строковые функции</h3>
    <p><code>LENGTH</code> считает длину строки, <code>UPPER</code> и <code>LOWER</code> меняют регистр, <code>TRIM</code> убирает пробелы по краям. <code>SUBSTR(s, start, len)</code> вырезает подстроку; нумерация символов начинается с <b>1</b>.</p>
    <p><code>REPLACE</code> заменяет фрагмент текста, <code>INSTR</code> ищет позицию подстроки, а <code>||</code> склеивает строки. Для форматирования используют <code>printf(...)</code> или <code>format(...)</code> — доступность зависит от СУБД; в SQLite обычно используют <code>printf</code>.</p>
    <pre><code>SELECT UPPER(TRIM(name)), SUBSTR(name, 1, 12), INSTR(name, 'ООО');
SELECT 'ООО' || ' ' || 'Компании';
SELECT printf('%s: %.2f', name, price);</code></pre>

    <h3>CAST и типы</h3>
    <p><code>CAST('123' AS INTEGER)</code> превращает текст в число, а <code>CAST(123 AS TEXT)</code> — число в текст. При преобразовании возможны потери или ошибки, поэтому проверяйте результат.</p>
    <p>С датами будьте аккуратны: <code>CAST</code> меняет тип значения, но не всегда парсит или переформатирует дату. В SQLite даты часто хранятся как текст; для работы с ними используйте date-функции и синтаксис конкретной СУБД.</p>

    <h3>IFNULL, COALESCE, NULLIF</h3>
    <ul>
      <li><code>IFNULL(value, fallback)</code> подставляет <code>fallback</code>, если <code>value</code> равен <code>NULL</code>.</li>
      <li><code>COALESCE(value, fallback, ...)</code> возвращает первое непустое значение; с ним вы уже встречались.</li>
      <li><code>NULLIF(a, b)</code> возвращает <code>NULL</code>, если <code>a = b</code>, иначе возвращает <code>a</code>.</li>
    </ul>

    <h3>LIMIT и OFFSET</h3>
    <p><code>LIMIT n</code> ограничивает результат первыми <code>n</code> строками, а <code>OFFSET m</code> пропускает <code>m</code> строк. Для страницы с <code>n</code> записями используйте <code>LIMIT n OFFSET (page - 1) * n</code>.</p>
    <pre><code>-- Вторая страница по 5 строк:
SELECT id, name, price
FROM products
ORDER BY price DESC
LIMIT 5 OFFSET 5;</code></pre>

    <h3>LIKE, GLOB и REGEXP</h3>
    <p>В <code>LIKE</code> <code>%</code> означает любую последовательность символов, а <code>_</code> — ровно один символ.</p>
    <p><code>GLOB</code> — оператор SQLite с шаблонами <code>*</code> и <code>?</code>; он регистрозависимый, например <code>name GLOB 'ООО*'</code>. <code>REGEXP</code> в SQLite по умолчанию отсутствует: в PostgreSQL регулярные выражения задают через <code>~</code>, а в MySQL используют <code>REGEXP</code>.</p>
  `,
  examples: [
    { title: 'Числа: средний чек, размах, округление', sql: 'SELECT ROUND(AVG(total), 2) AS avg_check, ROUND(MAX(total) - MIN(total), 2) AS spread, COUNT(*) AS orders FROM orders;' },
    { title: 'ABS, ROUND, CAST — маленькие примеры', sql: 'SELECT ABS(-5) AS a, ROUND(3.14159, 2) AS r, CAST(7.9 AS INTEGER) AS c;' },
    { title: 'CAST: из текста в число и обратно', sql: "SELECT CAST('123' AS INTEGER) + 1 AS plus_one, CAST(123 AS TEXT) || ' руб.' AS label;" },
    { title: 'Строки: UPPER, TRIM, SUBSTR, REPLACE', sql: "SELECT UPPER(TRIM(name)) AS up, SUBSTR(name, 1, 12) AS first12, REPLACE(name, 'ООО', 'Компания') AS replaced FROM customers WHERE name LIKE 'ООО%' ORDER BY name LIMIT 5;" },
    { title: 'LIMIT + OFFSET: вторая страница по 5', sql: 'SELECT id, name, price FROM products ORDER BY price DESC LIMIT 5 OFFSET 5;' },
    { title: 'IFNULL и CAST: руководитель или прочерк', sql: "SELECT name, IFNULL(CAST(manager_id AS TEXT), '—') AS manager FROM employees ORDER BY id;" }
  ],
  task: {
    intro: 'Выведите 3-й, 4-й и 5-й по величине заказы: столбцы <code>id</code> и <code>total</code>, по убыванию total.',
    starter: "SELECT id, total\nFROM orders\nORDER BY total DESC\n-- пропустите первые два заказа (LIMIT ... OFFSET ...)\n;",
    solution: "SELECT id, total\nFROM orders\nORDER BY total DESC\nLIMIT 3 OFFSET 2;",
    ordered: true,
    hint: 'LIMIT 3 OFFSET 2 — пропустить 2 строки и взять 3 следующие.'
  },
  quiz: [
    { q: 'Что вернёт LIMIT 10 OFFSET 20?', options: ['Первые 10 строк', 'Строки 11–20', 'Строки 21–30', 'Последние 10 строк'], answer: 2, explain: 'OFFSET 20 пропускает первые 20 строк, поэтому LIMIT 10 возвращает строки 21–30.' },
    { q: "Что вернёт SUBSTR('SQL', 1, 2)?", options: ['SQ', 'QL', 'SQL', 'S'], answer: 0, explain: 'Нумерация с 1: с первого символа, длина 2 → «SQ».' },
    { q: 'Что вернёт ABS(-5)?', options: ['-5', '5', '0', 'Ошибка'], answer: 1, explain: 'ABS возвращает абсолютное значение, поэтому ABS(-5) = 5.' },
    { q: "Что вернёт CAST('42' AS INTEGER) + 1?", options: ['421', '43', 'Ошибка', '42'], answer: 1, explain: 'CAST превращает текст «42» в число 42; 42 + 1 = 43.' }
  ]
});

LESSONS.push({
  id: 'sysanalyst',
  num: '★',
  title: 'Системный аналитик и продукт',
  subtitle: 'Что взять аналитику данных из программы «Системный аналитик»',
  type: 'program',
  theory: `
    <p>Программа «Системный аналитик» включает <b>8 модулей</b>, <b>45 академических часов</b> и <b>10 недель</b>; зачёт — <b>от 70%</b>. Для аналитика данных это соседняя база: требования, модель данных, API и события помогают понять, откуда берутся данные и что от вас хотят. Тексты ниже — краткий конспект своими словами.</p>

    <h3>8 модулей → что полезно аналитику данных → где в портале</h3>
    <div class="table-wrap"><table>
      <tr><th>Модуль</th><th>Что полезно аналитику данных</th><th>Где в портале</th></tr>
      <tr><td>01 Роль бизнес- и системного аналитика в команде (Agile, Scrum, Kanban; кто за что отвечает)</td><td>Понимание процесса разработки</td><td>Словарь терминов ниже</td></tr>
      <tr><td>02 Требования (бизнес-, пользовательские, технические; User Story, Use Case; интервью; приоритеты)</td><td>Умение уточнить задачу и метрику</td><td><a href="#/lesson/l10">урок l10</a> + словарь</td></tr>
      <tr><td>03 Сценарии, интерфейс, моделирование (user journey, BPMN, UML)</td><td>Путь пользователя — основа воронки</td><td><a href="#/lesson/l10">урок l10</a> + словарь</td></tr>
      <tr><td>04 Базы данных (реляционная модель, PK/FK, ERD, SQL: выборка, фильтрация, JOIN)</td><td>Ядро профессии</td><td><a href="#/lesson/l1">уроки l1–l5</a>, <a href="#/lesson/l13erd">l13erd</a> (новый)</td></tr>
      <tr><td>05 API и интеграции (REST vs gRPC, коды ответов, Swagger, Postman)</td><td>Откуда брать данные</td><td>Словарь</td></tr>
      <tr><td>06 Асинхронность и события (Kafka, RabbitMQ, сбои доставки)</td><td>События, логи, воронка</td><td><a href="#/lesson/l10">урок l10</a> + словарь</td></tr>
      <tr><td>07 Архитектура (монолит vs микросервисы, C4)</td><td>Контекст данных в системе</td><td>Словарь</td></tr>
      <tr><td>08 Итоговый проект (собрать всё в один документ, чек-лист)</td><td>Как оформить кейс</td><td><a href="#/lesson/portfolio">«О проекте» / «Портфолио»</a></td></tr>
    </table></div>

    <h3 id="glossary">Словарь терминов</h3>
    <dl>
      <dt><b>Agile</b></dt><dd>Подход к работе итерациями и обратной связью, который позволяет корректировать приоритеты.</dd>
      <dt><b>Scrum</b></dt><dd>Фреймворк Agile с ролями, событиями и спринтами для последовательной работы команды.</dd>
      <dt><b>Kanban</b></dt><dd>Визуализация рабочего процесса и ограничение незавершённой работы, чтобы быстрее выявлять узкие места.</dd>
      <dt><b>User Story</b></dt><dd>Короткое требование в формате «как роль, я хочу действие, чтобы ценность».</dd>
      <dt><b>Use Case</b></dt><dd>Сценарий, в котором пользователь достигает цели с помощью системы.</dd>
      <dt><b>ТЗ</b></dt><dd>Документ, в котором согласованы требования к системе и критерии приёмки.</dd>
      <dt><b>BPMN</b></dt><dd>Нотация для описания бизнес-процессов и их участников.</dd>
      <dt><b>UML</b></dt><dd>Семейство диаграмм для моделирования программной системы.</dd>
      <dt><b>ERD</b></dt><dd>Диаграмма сущностей, атрибутов и связей между данными.</dd>
      <dt><b>REST</b></dt><dd>Архитектурный стиль для работы с ресурсами через HTTP; часто используют JSON.</dd>
      <dt><b>gRPC</b></dt><dd>RPC-фреймворк с бинарным protobuf и строгим контрактом, обычно работает через HTTP/2.</dd>
      <dt><b>Swagger/OpenAPI</b></dt><dd>Описание API-контракта, документация и инструменты для работы с ним.</dd>
      <dt><b>Postman</b></dt><dd>Инструмент для отправки API-запросов, проверки ответов и тестирования интеграций.</dd>
      <dt><b>Брокер сообщений (Kafka, RabbitMQ)</b></dt><dd>Помогает асинхронно передавать сообщения между сервисами и обрабатывать сбои доставки.</dd>
      <dt><b>Монолит / микросервисы</b></dt><dd>Монолит разворачивается как единое приложение; микросервисы — как независимые сервисы.</dd>
      <dt><b>C4</b></dt><dd>Нотация архитектуры на четырёх уровнях: контекст, контейнеры, компоненты и код.</dd>
      <dt><b>Jira / Confluence</b></dt><dd>Jira помогает вести задачи, а Confluence — хранить документы и знания команды.</dd>
      <dt><b>Коды ответов HTTP</b></dt><dd>200 — успех; 201 — создано; 400 — неправильный запрос; 401 — нужна авторизация; 403 — доступ запрещён; 404 — не найдено; 500 — ошибка сервера.</dd>
    </dl>

    <h3>Что не обязательно аналитику данных</h3>
    <p><b>BPMN, UML, C4 и PlantUML</b> — сильные инструменты системного аналитика. Аналитику данных важнее SQL, Excel, BI и понимание метрик; схемы можно изучать по мере необходимости.</p>

  `,
  quiz: [
    { q: 'User Story — это…', options: ['короткое требование «как роль, я хочу действие, чтобы ценность»', 'схема бизнес-процесса', 'тип API', 'формат хранения данных'], answer: 0, explain: 'User Story описывает потребность роли через действие и ценность, а не схему процесса или API.' },
    { q: 'Что верно про REST и gRPC?', options: ['REST обычно HTTP + JSON, gRPC — бинарный на protobuf со строгим контрактом', 'gRPC работает только в браузере', 'REST не использует HTTP', 'Это одно и то же'], answer: 0, explain: 'REST обычно использует HTTP и JSON, а gRPC — бинарный protobuf и строгий контракт.' },
    { q: 'Код ответа 404 означает…', options: ['Успех', 'Не найдено', 'Ошибка сервера', 'Нет авторизации'], answer: 1, explain: 'Код 404 означает, что запрошенный ресурс не найден.' },
    { q: 'Брокер сообщений (Kafka, RabbitMQ) нужен, чтобы…', options: ['хранить пароли', 'асинхронно передавать сообщения между сервисами и переживать сбои доставки', 'заменять SQL', 'рисовать диаграммы'], answer: 1, explain: 'Брокер помогает сервисам асинхронно обмениваться сообщениями и обрабатывать сбои доставки.' },
    { q: 'Нотация C4 описывает…', options: ['архитектуру на 4 уровнях: контекст → контейнеры → компоненты → код', 'схему базы данных', 'план обучения', 'API-контракт'], answer: 0, explain: 'C4 описывает архитектуру на четырёх уровнях: контекст, контейнеры, компоненты и код.' }
  ]
});

LESSONS.push({
  id: 'coursemap',
  num: '★',
  title: 'Карта курса',
  subtitle: 'Как темы разложены по урокам портала',
  type: 'map',
  theory: `
    <p>Тексты уроков портала написаны своими словами. Ниже — карта тем: какая тема где закреплена в учебнике.</p>

    <h3>Темы → уроки портала</h3>
    <div class="table-wrap"><table>
      <tr><th>Тема</th><th>Где в портале</th></tr>
      <tr><td>БД, SQL</td><td><code>l1</code></td></tr>
      <tr><td>SELECT, ORDER BY</td><td><code>l2</code></td></tr>
      <tr><td>WHERE, LIKE, NULL</td><td><code>l3</code></td></tr>
      <tr><td>GROUP BY, HAVING, агрегаты</td><td><code>l4</code></td></tr>
      <tr><td>JOIN</td><td><code>l5</code></td></tr>
      <tr><td>подзапросы</td><td><code>l6</code></td></tr>
      <tr><td>даты и текст</td><td><code>l9</code></td></tr>
      <tr><td>UNION/INTERSECT/EXCEPT</td><td><code>l11set</code></td></tr>
      <tr><td>CREATE/INSERT/UPDATE/DELETE/ALTER/DROP</td><td><code>l12dml</code></td></tr>
      <tr><td>проектирование, ER, нормализация</td><td><code>l13erd</code></td></tr>
      <tr><td>VIEW, индексы</td><td><code>l14view</code></td></tr>
      <tr><td>числовые/строковые функции, LIMIT/OFFSET, GLOB</td><td><code>l15func</code></td></tr>
      <tr><td>CTE, рекурсия, GENERATE_SERIES, каталоги</td><td><code>l16cte</code></td></tr>
      <tr><td>JSON, JSONB, ARRAY</td><td><code>l17json</code></td></tr>
      <tr><td>MATERIALIZED VIEW, индексы, EXPLAIN</td><td><code>l18perf</code></td></tr>
      <tr><td>Итоговый проект и контроль качества</td><td><code>l19project</code></td></tr>
      <tr><td>Системный аналитик и продукт</td><td><code>sysanalyst</code> — <a href="#/lesson/sysanalyst">открыть</a></td></tr>
      <tr><td>шпаргалка</td><td><code>cheat</code></td></tr>
      <tr><td>вопросы</td><td><code>interview</code></td></tr>
      <tr><td>инструменты, книги, курсы</td><td><code>resources</code></td></tr>
    </table></div>
    <p><b>Различия диалектов:</b> браузерный тренажёр выполняет SQLite. PostgreSQL, DBeaver, MySQL Workbench и MariaDB описаны как отдельные инструменты; их установка и специфический синтаксис не имитируются.</p>

    <h3>Новые уроки</h3>
    <ul>
      <li><code>l11set</code> — UNION, INTERSECT, EXCEPT;</li>
      <li><code>l12dml</code> — DDL/DML;</li>
      <li><code>l13erd</code> — проектирование, ER, нормализация;</li>
      <li><code>l14view</code> — VIEW, индексы;</li>
      <li><code>l15func</code> — функции, LIMIT/OFFSET;</li>
      <li><code>l16cte</code>, <code>l17json</code>, <code>l18perf</code>, <code>l19project</code> — рекурсия, JSON, производительность, итоговый проект;</li>
      <li><code>sqlproject</code> — карта программы и различия PostgreSQL/SQLite — <a href="#/lesson/sqlproject">открыть</a>;</li>
      <li><code>sysanalyst</code> — страница «Системный аналитик и продукт» — <a href="#/lesson/sysanalyst">открыть</a>.</li>
    </ul>
  `,
  quiz: []
});
