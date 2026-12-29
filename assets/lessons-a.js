/* Учебник ACADEM_SQL — уроки 1–5 */

var LESSONS = [];

LESSONS.push({
  id: 'l1',
  num: 1,
  title: 'Знакомство с SQL',
  subtitle: 'Что такое база данных, SQL и как читать первый запрос',
  theory: `
    <h3>Что такое база данных</h3>
    <p><b>База данных (БД)</b> — упорядоченное хранилище данных. Реляционная БД хранит данные в <b>таблицах</b>: строки — записи, столбцы — поля с типами (число, текст, дата). У каждой таблицы есть <b>первичный ключ</b> (<code>id</code>) — уникальный номер строки.</p>
    <p><b>СУБД</b> (система управления БД) — программа, которая хранит таблицы и понимает запросы: PostgreSQL, MySQL, SQLite, ClickHouse, BigQuery.</p>

    <h3>Что такое SQL</h3>
    <p><b>SQL</b> (Structured Query Language) — декларативный язык: вы описываете <i>что</i> хотите получить, а не как это считать. Основные области:</p>
    <ul>
      <li><b>DQL</b> — выборка данных: <code>SELECT</code> (90% работы аналитика);</li>
      <li><b>DDL</b> — структура: <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>;</li>
      <li><b>DML</b> — изменение данных: <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li>
    </ul>
    <p>Диалекты немного различаются синтаксисом функций. Аналитик чаще всего встречается с <b>PostgreSQL</b> (продуктовые базы), <b>BigQuery/Snowflake</b> (дата-склады), <b>ClickHouse</b> (логи, большие объёмы). В этом учебнике запросы выполняются на <b>SQLite</b> прямо в браузере — синтаксис совместим с PostgreSQL на 95%, особые случаи мы отмечаем.</p>

    <h3>Наша учебная база — «Академия»</h3>
    <p>Это небольшой интернет-магазин + компания. Семь таблиц, на них построены уроки 1–10; урок 11 использует вторую базу «Стройка»:</p>
    <div class="table-wrap"><table>
      <tr><th>Таблица</th><th>Что хранит</th><th>Пример строки</th></tr>
      <tr><td><code>customers</code></td><td>клиенты магазина</td><td>ООО «ТехноСервис», Москва, Опт</td></tr>
      <tr><td><code>orders</code></td><td>заказы</td><td>заказ №12 от 2026-03-14, статус «доставлен»</td></tr>
      <tr><td><code>order_items</code></td><td>товары внутри заказа</td><td>заказ 12 → товар 3 × 2 шт.</td></tr>
      <tr><td><code>products</code></td><td>каталог товаров</td><td>Ноутбук Lenovo, Электроника, 74 990</td></tr>
      <tr><td><code>employees</code></td><td>сотрудники компании</td><td>Иванов А., отдел Аналитика, 210 000</td></tr>
      <tr><td><code>departments</code></td><td>отделы</td><td>Аналитика, бюджет 4 500 000</td></tr>
      <tr><td><code>user_events</code></td><td>события на сайте (воронка)</td><td>user 7, 2026-12-05, «добавил в корзину»</td></tr>
    </table></div>
    <p>user_events.user_id — это посетители сайта (1–30); они не связаны с клиентами customers (20) — в реальных базах «пользователи» и «клиенты» тоже разные сущности.</p>

    <h3>Первый запрос</h3>
    <p>Минимальный запрос: <code>SELECT столбцы FROM таблица;</code>. Каждый запрос заканчивается точкой с запятой. <code>*</code> означает «все столбцы».</p>
    <pre><code>SELECT *
FROM products
LIMIT 5;</code></pre>
    <div class="note">💡 В реальных задачах никогда не используйте <code>SELECT *</code> в продакшене: берите только нужные столбцы — так быстрее и понятнее.</div>
  `,
  examples: [
    { title: 'Все товары (первые 5)', sql: 'SELECT * FROM products LIMIT 5;' },
    { title: 'Топ-3 самых дорогих товара', sql: 'SELECT name, price FROM products ORDER BY price DESC LIMIT 3;' },
    { title: 'Пять первых клиентов', sql: 'SELECT id, name, city FROM customers LIMIT 5;' }
  ],
  task: {
    intro: 'Выведите <b>названия и цены</b> всех товаров, отсортированные по возрастанию цены. Столбцы: <code>name</code>, <code>price</code>.',
    starter: 'SELECT name, price\nFROM products\n-- добавьте сортировку по возрастанию цены\n;',
    solution: 'SELECT name, price\nFROM products\nORDER BY price ASC;',
    checkColumns: true,
    ordered: true,
    hint: 'Сортировка — ORDER BY название_столбца ASC (по возрастанию, это и есть умолчание) или DESC (по убыванию).'
  },
  extraTasks: [
    {
      title: 'Первые пять клиентов',
      intro: 'Выведите <code>id</code> и <code>name</code> пяти первых клиентов, отсортированных по возрастанию <code>id</code>.',
      starter: 'SELECT id, name\nFROM customers\n-- добавьте сортировку и LIMIT 5\n;',
      solution: 'SELECT id, name FROM customers ORDER BY id ASC LIMIT 5;',
      checkColumns: true,
      ordered: true,
      hint: 'Используйте ORDER BY id ASC и LIMIT 5.'
    },
    {
      title: 'Доставленные заказы',
      intro: 'Найдите <code>id</code>, <code>order_date</code> и <code>total</code> доставленных заказов. Отсортируйте по <code>total</code> по убыванию и оставьте первые 5.',
      starter: 'SELECT id, order_date, total\nFROM orders\n-- добавьте WHERE и сортировку\n;',
      solution: "SELECT id, order_date, total FROM orders WHERE status = 'доставлен' ORDER BY total DESC LIMIT 5;",
      checkColumns: true,
      ordered: true,
      hint: 'WHERE status = \'доставлен\', затем ORDER BY total DESC LIMIT 5.'
    },
    {
      title: 'Клиенты Москвы',
      intro: 'Выведите <code>name</code> и <code>city</code> клиентов из Москвы, отсортированных по имени по алфавиту.',
      starter: 'SELECT name, city\nFROM customers\n-- добавьте условие по городу\n;',
      solution: "SELECT name, city FROM customers WHERE city = 'Москва' ORDER BY name ASC;",
      checkColumns: true,
      ordered: true,
      hint: 'Добавьте WHERE city = \'Москва\' и ORDER BY name ASC.'
    },
    {
      title: 'Электроника по цене',
      intro: 'Найдите товары категории <code>Электроника</code>. Выведите <code>name</code>, <code>category</code> и <code>price</code>, отсортировав по цене по убыванию.',
      starter: 'SELECT name, category, price\nFROM products\n-- добавьте фильтр категории\n;',
      solution: "SELECT name, category, price FROM products WHERE category = 'Электроника' ORDER BY price DESC;",
      checkColumns: true,
      ordered: true,
      hint: 'WHERE category = \'Электроника\' и ORDER BY price DESC.'
    },
    {
      title: 'Дорогие заказы',
      intro: 'Найдите заказы с суммой <code>total</code> не меньше 50 000. Выведите <code>id</code>, <code>customer_id</code> и <code>total</code>, отсортировав по сумме по убыванию.',
      starter: 'SELECT id, customer_id, total\nFROM orders\n-- добавьте условие по сумме\n;',
      solution: 'SELECT id, customer_id, total FROM orders WHERE total >= 50000 ORDER BY total DESC;',
      checkColumns: true,
      ordered: true,
      hint: 'Используйте WHERE total >= 50000 и ORDER BY total DESC.'
    },
    {
      title: 'Книги по возрастанию цены',
      intro: 'Выведите <code>name</code> и <code>price</code> товаров категории <code>Книги</code>, отсортировав их по цене по возрастанию.',
      starter: 'SELECT name, price\nFROM products\n-- добавьте фильтр категории и сортировку\n;',
      solution: "SELECT name, price FROM products WHERE category = 'Книги' ORDER BY price ASC;",
      checkColumns: true,
      ordered: true,
      hint: 'WHERE category = \'Книги\' и ORDER BY price ASC.'
    }
  ],
  quiz: [
    { q: 'Что расшифровывается SQL?', options: ['Structured Query Language', 'Simple Question Language', 'Sequential Query Logic', 'Standard Query List'], answer: 0, explain: 'SQL — Structured Query Language, «структурированный язык запросов».' },
    { q: 'Какой оператор выбирает столбцы из таблицы?', options: ['FETCH', 'SELECT', 'GET', 'SHOW'], answer: 1, explain: 'SELECT — основной оператор выборки данных.' },
    { q: 'Что вернёт запрос SELECT * FROM orders?', options: ['Только id заказов', 'Все столбцы всех заказов', 'Первую строку таблицы', 'Число заказов'], answer: 1, explain: 'Звёздочка означает «все столбцы».' },
    { q: 'Как ограничить число строк в результате?', options: ['TOP 5 в конце', 'LIMIT 5', 'END 5', 'ROW 5'], answer: 1, explain: 'LIMIT n ограничивает результат. В SQL Server это TOP n, в стандарте — FETCH FIRST n ROWS.' }
  ]
});

LESSONS.push({
  id: 'l2',
  num: 2,
  title: 'SELECT, алиасы, DISTINCT, ORDER BY',
  subtitle: 'Формируем результат: столбцы, вычисления, сортировка, уникальность',
  theory: `
    <h3>Выборка столбцов и вычисления</h3>
    <p>В <code>SELECT</code> можно перечислять не только столбцы, но и выражения — они создаются «на лету» и не меняют данные в таблице:</p>
    <pre><code>SELECT name,
       price * 0.9 AS price_with_discount,
       price * 0.9 * 1.2 AS price_back
FROM products;</code></pre>

    <h3>Алиасы (AS)</h3>
    <p><code>AS</code> даёт столбцу понятное имя в результате. Алиасы обязательны для вычисляемых столбцов и очень удобны в отчётах:</p>
    <pre><code>SELECT name AS "Товар", price AS "Цена"
FROM products;</code></pre>

    <h3>Сортировка ORDER BY</h3>
    <ul>
      <li><code>ORDER BY col</code> — по возрастанию (ASC), <code>ORDER BY col DESC</code> — по убыванию;</li>
      <li>несколько ключей: <code>ORDER BY a, b</code> — сначала по <code>a</code>, при равенстве — по <code>b</code>;</li>
      <li>сортировать можно по столбцу, которого нет в SELECT (кроме DISTINCT-запросов);</li>
      <li>без ORDER BY порядок строк <b>не гарантирован</b> — в аналитике почти всегда пишем его явно.</li>
    </ul>

    <h3>Уникальность DISTINCT</h3>
    <p><code>SELECT DISTINCT city</code> убирает дубли строк. Проверка: <code>SELECT DISTINCT status FROM orders</code> — «какие вообще есть статусы?»</p>

    <h3>Ограничение строк</h3>
    <div class="table-wrap"><table>
      <tr><th>Диалект</th><th>Синтаксис</th></tr>
      <tr><td>SQLite / PostgreSQL / MySQL</td><td><code>LIMIT 10 OFFSET 5</code></td></tr>
      <tr><td>SQL Server</td><td><code>SELECT TOP 10 ...</code></td></tr>
      <tr><td>Стандарт SQL</td><td><code>FETCH FIRST 10 ROWS ONLY</code></td></tr>
    </table></div>
  `,
  examples: [
    { title: 'Алиасы и выражение', sql: 'SELECT name AS product, price, ROUND(price * 0.9, 2) AS sale_price\nFROM products\nLIMIT 5;' },
    { title: 'Уникальные города клиентов', sql: 'SELECT DISTINCT city FROM customers ORDER BY city;' },
    { title: 'Сортировка по двум полям', sql: 'SELECT name, category, price\nFROM products\nORDER BY category ASC, price DESC\nLIMIT 8;' }
  ],
  task: {
    intro: 'Составьте список <b>уникальных городов</b>, где есть клиенты, по алфавиту. Ровно один столбец <code>city</code>, без повторов, по возрастанию.',
    starter: 'SELECT -- что выбрать и как избавиться от дублей?\nFROM customers\n;',
    solution: 'SELECT DISTINCT city\nFROM customers\nORDER BY city ASC;',
    ordered: true,
    hint: 'DISTINCT убирает повторы, ORDER BY city сортирует по алфавиту.'
  },
  quiz: [
    { q: 'Что делает ключевое слово DISTINCT?', options: ['Сортирует результат', 'Убирает дублирующиеся строки', 'Удаляет NULL', 'Выбирает первичный ключ'], answer: 1, explain: 'DISTINCT оставляет только уникальные комбинации столбцов.' },
    { q: 'Как отсортировать значения по убыванию?', options: ['ORDER BY col DOWN', 'SORT BY col DESC', 'ORDER BY col DESC', 'ORDER BY col LAST'], answer: 2, explain: 'DESC — descending (убывание), ASC — ascending (возрастание).' },
    { q: 'Что произойдёт при ORDER BY a, b?', options: ['Сначала по b, потом по a', 'Сначала по a, при равенстве значений — по b', 'Ошибка: нельзя два столбца', 'Случайный порядок'], answer: 1, explain: 'Ключи сортировки работают слева направо.' },
    { q: 'Выражение SELECT price * 0.9 изменит данные в таблице products?', options: ['Да, навсегда', 'Нет, оно вычисляется только для вывода', 'Да, если нет WHERE', 'Только с DISTINCT'], answer: 1, explain: 'SELECT вычисляет значения «на лету», исходная таблица не меняется.' }
  ]
});

LESSONS.push({
  id: 'l3',
  num: 3,
  title: 'WHERE: фильтрация строк',
  subtitle: 'Сравнения, AND/OR, IN, LIKE, BETWEEN, NULL',
  theory: `
    <h3>Операторы сравнения</h3>
    <pre><code>WHERE price > 5000
WHERE status = 'доставлен'
WHERE order_date >= '2026-03-01'
WHERE status <> 'отменён'   -- не равно (можно !=)</code></pre>
    <p>Текст сравнивается <b>точно</b>: регистр и пробелы важны. Даты в нашей базе хранятся как строки в формате <code>YYYY-MM-DD</code> — и это удобно: лексикографическое сравнение строк совпадает с хронологическим: <code>'2026-03-05' &lt; '2026-03-12'</code>.</p>

    <h3>Логические операторы</h3>
    <ul>
      <li><code>AND</code> — оба условия истинны; <code>OR</code> — хотя бы одно; <code>NOT</code> — отрицание;</li>
      <li>приоритет: <code>NOT</code> → <code>AND</code> → <code>OR</code>. Сомневаетесь — скобки: <code>WHERE (a = 1 OR a = 2) AND b = 3</code>.</li>
    </ul>

    <h3>Полезные операторы</h3>
    <div class="table-wrap"><table>
      <tr><th>Оператор</th><th>Пример</th><th>Смысл</th></tr>
      <tr><td><code>IN</code></td><td><code>status IN ('новый','оплачен')</code></td><td>значение из списка</td></tr>
      <tr><td><code>NOT IN</code></td><td><code>city NOT IN ('Москва')</code></td><td>значения нет в списке</td></tr>
      <tr><td><code>BETWEEN</code></td><td><code>price BETWEEN 1000 AND 5000</code></td><td>диапазон, <b>границы включительно</b></td></tr>
      <tr><td><code>LIKE</code></td><td><code>name LIKE 'Книга%'</code></td><td>шаблон текста</td></tr>
      <tr><td><code>IS NULL</code></td><td><code>manager_id IS NULL</code></td><td>значение отсутствует</td></tr>
    </table></div>
    <p>В LIKE: <code>%</code> — любое число символов, <code>_</code> — ровно один. <code>'%ноутбук%'</code> — содержит, <code>'Но%'</code> — начинается с «Но».</p>

    <h3>Особый случай — NULL</h3>
    <p><code>NULL</code> — «значения нет». С ним нельзя сравниваться привычно: <code>WHERE manager_id = NULL</code> вернёт <b>пусто всегда</b>. Правильно: <code>IS NULL</code> / <code>IS NOT NULL</code>. И помните: любая операция с NULL даёт NULL, поэтому <code>COALESCE(x, 0)</code> подставляет значение по умолчанию.</p>
    <div class="warn">⚠️ Классическая ошибка на собеседовании: <code>WHERE col = NULL</code> вместо <code>WHERE col IS NULL</code>.</div>
  `,
  examples: [
    { title: 'Дешёвая электроника', sql: "SELECT name, price FROM products WHERE category = 'Электроника' AND price < 10000;" },
    { title: 'Новые и оплаченные заказы', sql: "SELECT id, order_date, status, total FROM orders WHERE status IN ('новый', 'оплачен') ORDER BY order_date DESC LIMIT 5;" },
    { title: 'Книги по LIKE', sql: "SELECT name, price FROM products WHERE name LIKE 'Книга%';" },
    { title: 'Сотрудники без руководителя', sql: 'SELECT name, salary FROM employees WHERE manager_id IS NULL;' }
  ],
  task: {
    intro: 'Найдите все заказы, оформленные <b>в марте 2026 года</b> со статусом <code>доставлен</code>. Выведите <code>id</code>, <code>order_date</code>, <code>total</code>, отсортируйте по убыванию суммы (<code>total</code>).',
    starter: "SELECT id, order_date, total\nFROM orders\nWHERE -- статус и период (март 2026)\nORDER BY -- по убыванию суммы\n;",
    solution: "SELECT id, order_date, total\nFROM orders\nWHERE status = 'доставлен'\n  AND order_date >= '2026-03-01'\n  AND order_date < '2026-04-01'\nORDER BY total DESC;",
    ordered: true,
    hint: 'Даты сравниваются как строки: order_date >= \'2026-03-01\' AND order_date < \'2026-04-01\' (границу 31 марта включать не обязательно — так даже безопаснее).'
  },
  quiz: [
    { q: 'Что вернёт WHERE price BETWEEN 1000 AND 5000?', options: ['Только значения строго между', 'Значения от 1000 до 5000 включительно', 'Только 1000 и 5000', 'Ошибку'], answer: 1, explain: 'BETWEEN включает обе границы — это эквивалент >= AND <=.' },
    { q: 'Почему WHERE manager_id = NULL не находит строк?', options: ['NULL нельзя присваивать', 'Сравнение с NULL всегда неизвестно — нужно IS NULL', 'Нужен ORDER BY', 'Работает, но медленно'], answer: 1, explain: 'NULL не равно ничему, даже самому себе. Только IS NULL / IS NOT NULL.' },
    { q: "Что ищет WHERE name LIKE 'Ноут%'", options: ['Содержит «Ноут» в любом месте', 'Начинается с «Ноут»', 'Ровно «Ноут»', 'Заканчивается на «Ноут»'], answer: 1, explain: '% в конце — любое продолжение строки; в начале — ищем по суффиксу.' },
    { q: 'Как прочитать WHERE a = 1 OR a = 2 AND a = 3?', options: ['(a=1 OR a=2) AND a=3', 'a=1 OR (a=2 AND a=3)', 'Всегда пусто', 'Как a=1 AND a=2 AND a=3'], answer: 1, explain: 'AND важнее OR. Для ясности пишите скобки.' }
  ]
});

LESSONS.push({
  id: 'l4',
  num: 4,
  title: 'Агрегаты, GROUP BY и HAVING',
  subtitle: 'Считаем суммы, средние, количество по группам',
  theory: `
    <h3>Агрегатные функции</h3>
    <div class="table-wrap"><table>
      <tr><th>Функция</th><th>Что считает</th></tr>
      <tr><td><code>COUNT(*)</code></td><td>число строк (в группе или всего)</td></tr>
      <tr><td><code>COUNT(col)</code></td><td>число строк, где <code>col</code> не NULL</td></tr>
      <tr><td><code>SUM(col)</code> / <code>AVG(col)</code></td><td>сумма / среднее (пропускает NULL)</td></tr>
      <tr><td><code>MIN(col)</code> / <code>MAX(col)</code></td><td>минимум / максимум</td></tr>
    </table></div>

    <h3>GROUP BY — группировка</h3>
    <p>Сначала строки делятся на группы по значению столбца, потом для каждой группы считается агрегат:</p>
    <pre><code>SELECT category, COUNT(*) AS cnt, AVG(price) AS avg_price
FROM products
GROUP BY category;</code></pre>
    <div class="rule">📜 Правило: в SELECT после GROUP BY могут быть только <b>столбцы группировки</b> и <b>агрегаты</b>. Всё остальное — ошибка (в PostgreSQL/стандарте).</div>

    <h3>Порядок выполнения запроса</h3>
    <ol>
      <li><code>FROM</code> — откуда берём строки;</li>
      <li><code>WHERE</code> — фильтр строк <b>до</b> группировки;</li>
      <li><code>GROUP BY</code> — группируем;</li>
      <li><code>HAVING</code> — фильтр <b>по агрегатам</b>, после группировки;</li>
      <li><code>SELECT</code> — формируем столбцы;</li>
      <li><code>ORDER BY</code> — сортируем.</li>
    </ol>
    <p>Отсюда главная разница: <code>WHERE price &gt; 1000</code> фильтрует строки до подсчёта, <code>HAVING COUNT(*) &gt; 5</code> — уже посчитанные группы.</p>

    <h3>Условный агрегат</h3>
    <pre><code>SELECT COUNT(*) AS total,
       SUM(CASE WHEN status = 'доставлен' THEN 1 ELSE 0 END) AS delivered
FROM orders;</code></pre>
    <p>Это «сводная таблица в одном запросе» — приём из урока про CASE, очень популярен в отчётах.</p>
  `,
  examples: [
    { title: 'Товары по категориям', sql: 'SELECT category, COUNT(*) AS cnt, ROUND(AVG(price), 2) AS avg_price\nFROM products\nGROUP BY category\nORDER BY avg_price DESC;' },
    { title: 'Статусы заказов', sql: 'SELECT status, COUNT(*) AS cnt\nFROM orders\nGROUP BY status\nORDER BY cnt DESC;' },
    { title: 'Клиенты, потратившие больше 30 000', sql: 'SELECT customer_id, SUM(total) AS spent\nFROM orders\nGROUP BY customer_id\nHAVING SUM(total) > 30000\nORDER BY spent DESC;' }
  ],
  task: {
    intro: 'Посчитайте <b>выручку по категориям товаров</b>: для каждой категории — сумма <code>quantity * unit_price</code> из <code>order_items</code> (столбец <code>revenue</code>). Нужны два столбца: <code>category</code> и <code>revenue</code>. Отсортируйте по убыванию выручки.<br><small>Подсказка: соедините <code>order_items</code> с <code>products</code> по <code>product_id = id</code> (урок про JOIN — если он впереди, используйте подзапрос или просто FROM order_items, products с условием в WHERE).</small>',
    starter: 'SELECT -- category и SUM(quantity * unit_price) AS revenue\nFROM order_items oi\nJOIN products p ON p.id = oi.product_id\nGROUP BY -- по какой колонке группируем?\nORDER BY -- по убыванию выручки\n;',
    solution: 'SELECT p.category,\n       SUM(oi.quantity * oi.unit_price) AS revenue\nFROM order_items oi\nJOIN products p ON p.id = oi.product_id\nGROUP BY p.category\nORDER BY revenue DESC;',
    ordered: true,
    hint: 'Сначала JOIN даёт строки «позиция + категория», потом GROUP BY p.category схлопывает их, SUM считает выручку.'
  },
  quiz: [
    { q: 'Чем WHERE отличается от HAVING?', options: ['Ничем', 'WHERE фильтрует строки до GROUP BY, HAVING — сгруппированные результаты', 'HAVING работает только без GROUP BY', 'WHERE можно по агрегатам, HAVING нельзя'], answer: 1, explain: 'Порядок: WHERE → GROUP BY → HAVING. В HAVING обращаются к агрегатам (HAVING COUNT(*) > 5).' },
    { q: 'Что вернёт COUNT(*)?', options: ['Число столбцов', 'Число строк', 'Число уникальных строк', 'Максимальный id'], answer: 1, explain: 'COUNT(*) считает строки (в группе, если есть GROUP BY).' },
    { q: 'SELECT city, COUNT(*) FROM customers GROUP BY country — что не так?', options: ['Ничем', 'city не указан в GROUP BY — ошибка в стандартном SQL', 'COUNT(*) нельзя с GROUP BY', 'Нужен HAVING'], answer: 1, explain: 'В SELECT допустимы только столбцы группировки и агрегаты.' },
    { q: 'Как AVG ведёт себя со значениями NULL?', options: ['Считает их нулями', 'Исключает из подсчёта', 'Возвращает NULL всегда', 'Вызывает ошибку'], answer: 1, explain: 'Агрегаты SUM/AVG/COUNT пропускают NULL — помните об этом при интерпретации!' }
  ]
});

LESSONS.push({
  id: 'l5',
  num: 5,
  title: 'JOIN: соединение таблиц',
  subtitle: 'INNER, LEFT, self-join — как собирать данные из нескольких таблиц',
  theory: `
    <h3>Зачем соединять таблицы</h3>
    <p>Нормализация хранит связанные данные отдельно: в <code>orders</code> лежит <code>customer_id</code> (внешний ключ), а имя клиента — в <code>customers</code>. <code>JOIN</code> склеивает строки двух таблиц по условию:</p>
    <pre><code>SELECT o.id, c.name
FROM orders o
JOIN customers c ON c.id = o.customer_id;</code></pre>
    <p>Алиасы <code>o</code>, <code>c</code> обязательны, когда в запросе одна и та же таблица или много столбцов.</p>

    <h3>Типы JOIN</h3>
    <div class="table-wrap"><table>
      <tr><th>Тип</th><th>Какие строки в результате</th></tr>
      <tr><td><code>INNER JOIN</code></td><td>только <b>совпавшие</b> строки обеих таблиц</td></tr>
      <tr><td><code>LEFT JOIN</code></td><td><b>все</b> строки левой (из FROM), справа — NULL если не совпало</td></tr>
      <tr><td><code>RIGHT JOIN</code></td><td>симметрично LEFT (все строки правой)</td></tr>
      <tr><td><code>FULL JOIN</code></td><td>все строки обеих, недостающие — NULL</td></tr>
    </table></div>
    <pre><code>-- визуально: INNER = пересечение, LEFT = пересечение + всё левое
   [  A ∩ B  ]        [  A ∩ B  + всё A  ]</code></pre>

    <h3>Сколько JOIN — столько соединений</h3>
    <p>Три и больше таблиц — не проблема: <code>orders → customers</code>, потом <code>order_items → products</code>. Связи: <code>orders.customer_id = customers.id</code>, <code>order_items.product_id = products.id</code>.</p>

    <h3>Self-join — таблица сама с собой</h3>
    <p>Когда строка ссылается на другую строку той же таблицы (руководитель в <code>employees.manager_id</code>):</p>
    <pre><code>SELECT e.name AS сотрудник, m.name AS руководитель
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;</code></pre>

    <h3>COALESCE — защита от NULL</h3>
    <p>LEFT JOIN даёт NULL для «недоставших» строк. <code>COALESCE(SUM(o.total), 0)</code> превратит NULL в 0 — так клиенты без заказов корректно попадут в отчёт.</p>
    <div class="note">💡 Правило аналитика: сначала спросите «что считать отсутствие связи?» — 0, NULL или отдельная категория. От этого зависит выбор INNER/LEFT.</div>
  `,
  examples: [
    { title: 'Заказы с именами клиентов (INNER)', sql: 'SELECT o.id, c.name AS customer, o.order_date, o.total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nORDER BY o.order_date DESC\nLIMIT 5;' },
    { title: 'Все сотрудники и их отделы (LEFT)', sql: 'SELECT e.name, d.name AS department, e.salary\nFROM employees e\nLEFT JOIN departments d ON d.id = e.department_id\nORDER BY e.salary DESC;' },
    { title: 'Self-join: сотрудник и руководитель', sql: "SELECT e.name AS сотрудник, COALESCE(m.name, '—') AS руководитель\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id;" }
  ],
  task: {
    intro: 'Для <b>каждого</b> клиента посчитайте: <code>orders_count</code> (число заказов) и <code>spent</code> (сумма всех заказов). Клиенты <b>без заказов</b> тоже должны попасть в результат со значениями 0. Столбцы: <code>name</code>, <code>orders_count</code>, <code>spent</code>. Отсортируйте по убыванию <code>spent</code>.',
    starter: 'SELECT c.name,\n       COUNT(o.id) AS orders_count,\n       COALESCE(SUM(o.total), 0) AS spent\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY -- что группируем?\nORDER BY -- по убыванию spent\n;',
    solution: 'SELECT c.name,\n       COUNT(o.id) AS orders_count,\n       COALESCE(SUM(o.total), 0) AS spent\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY spent DESC;',
    checkColumns: true,
    ordered: true,
    hint: 'LEFT JOIN от всех клиентов; COUNT(o.id) посчитает 0 для клиентов без заказов, а SUM даст NULL — поэтому COALESCE(..., 0). Группируйте по c.id, c.name (правило урока 4).'
  },
  quiz: [
    { q: 'Что вернёт INNER JOIN, если совпадений нет у правой строки?', options: ['Строка с NULL', 'Строка попадёт в результат', 'Строка не попадёт в результат', 'Ошибка'], answer: 2, explain: 'INNER JOIN оставляет только пересечение (совпавшие пары).' },
    { q: 'В LEFT JOIN строка левой таблицы без пары справа...', options: ['не выводится', 'выводится с NULL в столбцах правой', 'выводится с 0', 'вызывает ошибку'], answer: 1, explain: 'LEFT = всё из левой + совпадения; недостающее — NULL.' },
    { q: 'Зачем COALESCE(SUM(total), 0)?', options: ['Ускорить запрос', 'Заменить NULL на 0 в отчёте', 'Отбросить дубли', 'Округлить сумму'], answer: 1, explain: 'COALESCE возвращает первое не-NULL значение — стандартная защита от NULL в агрегатах.' },
    { q: 'Что такое self-join?', options: ['Соединение таблицы самой с собой', 'Соединение двух одинаковых баз', 'JOIN без ON', 'Подзапрос в FROM'], answer: 0, explain: 'Классический пример — сотрудник и его руководитель в одной таблице employees.' }
  ]
});
