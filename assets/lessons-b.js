/* ACADEM_SQL — уроки 6–10, шпаргалка, собеседование */

LESSONS.push({
  id: 'l6',
  num: 6,
  title: 'Подзапросы и CTE',
  subtitle: 'WITH — именованные выборки, вложенные запросы',
  theory: `
    <h3>Подзапрос — запрос внутри запроса</h3>
    <p>Подзапрос возвращает значение или таблицу, с которой работает внешний запрос.</p>

    <h4>1. В WHERE — скалярный подзапрос</h4>
    <pre><code>SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);</code></pre>

    <h4>2. В WHERE через IN</h4>
    <pre><code>SELECT name
FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE total > 50000);</code></pre>

    <h4>3. В FROM — производная таблица</h4>
    <pre><code>SELECT *
FROM (SELECT customer_id, SUM(total) AS spent
      FROM orders GROUP BY customer_id) t
WHERE spent > 30000;</code></pre>

    <h3>CTE — Common Table Expression (WITH)</h3>
    <p><code>WITH</code> даёт выборке <b>имя</b> перед основным запросом. Читается сверху вниз, к результату можно обращаться несколько раз:</p>
    <pre><code>WITH monthly AS (
    SELECT strftime('%Y-%m', order_date) AS m,
           SUM(total) AS revenue
    FROM orders
    GROUP BY m
)
SELECT * FROM monthly ORDER BY m;</code></pre>
    <div class="rule">📜 Правило: WITH в PostgreSQL можно использовать в подзапросах и в CTE других CTE; в SQLite/PostgreSQL 12+ результат CTE может быть «materialized» — не забывайте про индексы на больших данных.</div>

    <h3>Когда что выбирать</h3>
    <div class="table-wrap"><table>
      <tr><th>Инструмент</th><th>Когда удобен</th></tr>
      <tr><td>Подзапрос в WHERE</td><td>одно-два простых условия (среднее, список id)</td></tr>
      <tr><td>Производная таблица</td><td>промежуточный агрегат один раз</td></tr>
      <tr><td>CTE (WITH)</td><td>несколько шагов, читаемость, повторное использование, воронки и иерархии</td></tr>
    </table></div>
    <p>На собеседовании спрашивают именно разницу в <b>читаемости</b>: CTE превращает запрос в последовательность именованных шагов — так пишутся все «аналитические» SQL-скрипты.</p>
  `,
  examples: [
    { title: 'Товары дороже средней цены', sql: 'SELECT name, price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products)\nORDER BY price DESC;' },
    { title: 'Самый дорогой заказ и его клиент', sql: 'SELECT c.name, o.order_date, o.total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nWHERE o.total = (SELECT MAX(total) FROM orders);' },
    { title: 'CTE: агрегат как отдельный шаг', sql: 'WITH cat AS (\n  SELECT category, AVG(price) AS avg_price\n  FROM products\n  GROUP BY category\n)\nSELECT * FROM cat ORDER BY avg_price DESC;' }
  ],
  task: {
    intro: 'Напишите CTE <code>cust_orders</code> (агрегат по заказам), а затем из него выберите <b>клиентов с числом заказов строго больше 2</b>. Столбцы результата: <code>name</code> (имя клиента), <code>orders_count</code> (число заказов), <code>spent</code> (сумма заказов). Отсортируйте по убыванию <code>spent</code>.',
    starter: 'WITH cust_orders AS (\n  SELECT customer_id, COUNT(*) AS cnt, SUM(total) AS spent\n  FROM orders\n  GROUP BY customer_id\n)\nSELECT c.name, -- orders_count и spent из CTE\nFROM cust_orders co\nJOIN customers c ON c.id = co.customer_id\nWHERE -- число заказов > 2\nORDER BY -- по убыванию spent\n;',
    solution: 'WITH cust_orders AS (\n  SELECT customer_id, COUNT(*) AS cnt, SUM(total) AS spent\n  FROM orders\n  GROUP BY customer_id\n)\nSELECT c.name,\n       co.cnt AS orders_count,\n       co.spent AS spent\nFROM cust_orders co\nJOIN customers c ON c.id = co.customer_id\nWHERE co.cnt > 2\nORDER BY co.spent DESC;',
    ordered: true,
    hint: 'CTE уже посчитал cnt и spent — во внешнем запросе просто возьмите co.cnt AS orders_count, co.spent AS spent и отфильтруйте WHERE co.cnt > 2.'
  },
  quiz: [
    { q: 'Что делает WITH в SQL?', options: ['Объединяет таблицы', 'Создаёт именованную временную выборку (CTE) для основного запроса', 'Удаляет временные таблицы', 'Начинает транзакцию'], answer: 1, explain: 'WITH задаёт CTE: именованный шаг, к которому обращается основной SELECT.' },
    { q: 'Подзапрос в FROM — это...', options: ['корреляционный подзапрос', 'производная таблица (derived table)', 'индекс', 'VIEW'], answer: 1, explain: 'SELECT ... FROM (SELECT ...) AS t — классическая производная таблица.' },
    { q: 'Корреляционный подзапрос — это запрос...', options: ['который не использует таблицы', 'который ссылается на столбцы внешнего запроса', 'который всегда возвращает 1 строку', 'который написан в WITH'], answer: 1, explain: '«Корреляция» = связь с внешним запросом, часто выполняется для каждой внешней строки.' },
    { q: 'Главное преимущество CTE перед подзапросом в FROM:', options: ['Он всегда быстрее', 'Читаемость: шаги с именами, возможность обратиться дважды', 'CTE нельзя использовать в WHERE', 'CTE работает только с JOIN'], answer: 1, explain: 'Читаемость и повторное использование имён — причина, по которой CTE стали стандартом аналитического SQL.' }
  ]
});

LESSONS.push({
  id: 'l7',
  num: 7,
  title: 'CASE: условная логика',
  subtitle: 'Категоризация, сводные метрики, сегментация клиентов',
  theory: `
    <h3>Синтаксис CASE</h3>
    <pre><code>CASE
  WHEN условие1 THEN значение1
  WHEN условие2 THEN значение2
  ELSE значение_по_умолчанию
END</code></pre>
    <p>Проверяется сверху вниз, выполняется <b>первое</b> истинное условие. <code>ELSE</code> необязателен — без него результат NULL.</p>

    <h3>Три способа применения</h3>
    <h4>1. Новый столбец в SELECT</h4>
    <pre><code>SELECT name, price,
       CASE WHEN price >= 10000 THEN 'дорого'
            ELSE 'дёшево' END AS price_group
FROM products;</code></pre>

    <h4>2. Условный агрегат (сводка одним запросом)</h4>
    <pre><code>SELECT COUNT(*) AS total,
       SUM(CASE WHEN status = 'доставлен' THEN 1 END) AS delivered,
       SUM(CASE WHEN status = 'отменён'   THEN 1 END) AS cancelled
FROM orders;</code></pre>
    <p>Здесь <code>CASE</code> без <code>ELSE</code> даёт NULL для «не тех» строк, а <code>SUM</code> NULL пропускает — получается «подсчёт по флагу».</p>

    <h4>3. Группировка по выражению</h4>
    <pre><code>SELECT CASE WHEN salary >= 150000 THEN 'высокая'
            WHEN salary >= 100000 THEN 'средняя'
            ELSE 'низкая' END AS salary_level,
       COUNT(*) AS emp_cnt
FROM employees
GROUP BY salary_level;</code></pre>
    <div class="note">💡 CASE — это «IF в SQL» (в Excel это ВЕСЛИ / IF). Именно им аналитик делает бакеты, сегменты, флаги и воронки.</div>
  `,
  examples: [
    { title: 'Дорого/дёшево', sql: "SELECT name, price,\n       CASE WHEN price >= 10000 THEN 'дорого' ELSE 'дёшево' END AS price_group\nFROM products\nORDER BY price DESC;" },
    { title: 'Сводка по статусам в одной строке', sql: "SELECT COUNT(*) AS total,\n       SUM(CASE WHEN status = 'доставлен' THEN 1 ELSE 0 END) AS delivered,\n       SUM(CASE WHEN status = 'отменён' THEN 1 ELSE 0 END) AS cancelled,\n       ROUND(100.0 * SUM(CASE WHEN status = 'доставлен' THEN 1 ELSE 0 END) / COUNT(*), 1) AS delivered_pct\nFROM orders;" },
    { title: 'Уровни зарплат в отделах', sql: "SELECT department_id,\n       CASE WHEN salary >= 150000 THEN 'высокая'\n            WHEN salary >= 100000 THEN 'средняя'\n            ELSE 'низкая' END AS salary_level,\n       COUNT(*) AS cnt\nFROM employees\nGROUP BY department_id, salary_level\nORDER BY department_id;" }
  ],
  task: {
    intro: 'Сегментируйте клиентов по сумме всех их заказов: <b>≥ 50 000 → «VIP»</b>, <b>≥ 20 000 → «Средний»</b>, <b>иначе (включая клиентов без заказов) → «Новый»</b>. Столбцы: <code>name</code>, <code>segment</code>. Отсортируйте по убыванию суммы покупок.',
    starter: "SELECT c.name,\n       CASE\n         WHEN SUM(o.total) >= 50000 THEN 'VIP'\n         WHEN SUM(o.total) >= 20000 THEN 'Средний'\n         ELSE 'Новый'\n       END AS segment\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY -- по клиенту\nORDER BY -- по убыванию суммы\n;",
    solution: "SELECT c.name,\n       CASE\n         WHEN SUM(o.total) >= 50000 THEN 'VIP'\n         WHEN SUM(o.total) >= 20000 THEN 'Средний'\n         ELSE 'Новый'\n       END AS segment\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY SUM(o.total) DESC;",
    checkColumns: true,
    ordered: true,
    hint: 'CASE читает WHEN сверху вниз — сначала проверяется VIP. У клиентов без заказов SUM вернёт NULL: сравнения NULL >= 50000 неизвестны (не TRUE), поэтому они честно упадут в ELSE «Новый».'
  },
  quiz: [
    { q: 'Как CASE выбирает ветку?', options: ['По последнему WHEN', 'По первому истинному WHEN сверху вниз', 'Случайно', 'По ELSE'], answer: 1, explain: 'Порядок важен: поставьте более строгое условие раньше.' },
    { q: 'Что вернёт CASE без ELSE, если ни одно WHEN не сработало?', options: ['0', 'Пустая строка', 'NULL', 'Ошибка'], answer: 2, explain: 'Отсутствие совпадения без ELSE → NULL (учтите при агрегации).' },
    { q: 'Что посчитает COUNT(CASE WHEN status = \'оплачен\' THEN 1 END)?', options: ['Все строки', 'Число строк со статусом «оплачен»', 'Число NULL', 'Число статусов'], answer: 1, explain: 'Для остальных строк выражение даёт NULL, COUNT(col) NULL не считает.' },
    { q: 'Чем CASE отличается от WHERE?', options: ['Ничем', 'CASE создаёт значение в результате, WHERE отбрасывает строки', 'CASE работает только в GROUP BY', 'WHERE быстрее всегда'], answer: 1, explain: 'CASE не фильтрует — он преобразует/размечает строки. Фильтр — это WHERE/HAVING.' }
  ]
});

LESSONS.push({
  id: 'l8',
  num: 8,
  title: 'Оконные функции',
  subtitle: 'ROW_NUMBER, RANK, LAG, running total — must-have аналитика',
  theory: `
    <h3>Почему оконные функции — ядро аналитического SQL</h3>
    <p><code>GROUP BY</code> схлопывает строки, а <b>оконная функция</b> считает значение для каждой строки, <i>не меняя</i> результат выборки:</p>
    <pre><code>функция() OVER (
    PARTITION BY ...   -- «группа» внутри строки (опционально)
    ORDER BY ...       -- порядок внутри окна (для рангов и накоплений)
)</code></pre>

    <h3>Ранги</h3>
    <pre><code>SELECT name, salary,
       RANK()       OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dense_rnk,
       ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn
FROM employees;</code></pre>
    <div class="table-wrap"><table>
      <tr><th>Функция</th><th>При равных значениях</th></tr>
      <tr><td><code>ROW_NUMBER()</code></td><td>уникальные номера 1,2,3… (дубли «разруливает» случайно)</td></tr>
      <tr><td><code>RANK()</code></td><td>одинаковый ранг + пропуск: 1, 1, 3</td></tr>
      <tr><td><code>DENSE_RANK()</code></td><td>одинаковый ранг без пропуска: 1, 1, 2</td></tr>
    </table></div>

    <h3>Агрегаты в окне — накопительные суммы</h3>
    <pre><code>SELECT id, customer_id, order_date, total,
       SUM(total) OVER (PARTITION BY customer_id
                        ORDER BY order_date, id) AS running_total
FROM orders;</code></pre>
    <p>Без <code>PARTITION BY</code> — сумма по всей таблице; с ним — «сумма по каждому клиенту нарастающим итогом по дате».</p>

    <h3>LAG / LEAD — соседние строки</h3>
    <pre><code>SELECT id, order_date, total,
       LAG(total)  OVER (PARTITION BY customer_id ORDER BY order_date, id) AS prev_total,
       LEAD(total) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS next_total
FROM orders;</code></pre>
    <p><code>LAG</code> — значение строки-предшественника, <code>LEAD</code> — преемника. На них строятся дельты месяц к месяцу, «дни между заказами», MoM-рост.</p>

    <h3>Типовые задачи аналитика</h3>
    <ul>
      <li><b>Топ-N в группе</b>: ROW_NUMBER() OVER (PARTITION BY категория ORDER BY выручка DESC) ≤ 3;</li>
      <li><b>Накопительный итог / прогресс к цели</b>: SUM() OVER (ORDER BY ...);</li>
      <li><b>Изменение к прошлому периоду</b>: LAG(метрика) OVER (ORDER BY месяц);</li>
      <li><b>Первый/последний заказ</b>: MIN() OVER (PARTITION BY клиент) или ROW_NUMBER с ORDER BY дата.</li>
    </ul>
  `,
  examples: [
    { title: 'Ранг зарплаты внутри отдела', sql: 'SELECT name, department_id, salary,\n       RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk\nFROM employees\nORDER BY department_id, rnk;' },
    { title: 'Накопительная сумма заказов клиента', sql: 'SELECT id, customer_id, order_date, total,\n       SUM(total) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS running_total\nFROM orders\nWHERE customer_id = 2\nORDER BY order_date, id;' },
    { title: 'LAG: разница с предыдущим заказом', sql: 'SELECT id, order_date, total,\n       LAG(total) OVER (ORDER BY order_date, id) AS prev_total,\n       total - LAG(total) OVER (ORDER BY order_date, id) AS diff\nFROM orders\nORDER BY order_date, id\nLIMIT 8;' }
  ],
  task: {
    intro: 'Для каждого заказа посчитайте <b>накопительную сумму покупок клиента</b> — сумма всех заказов этого клиента по дате, включая текущий (столбец <code>running_total</code>). Выведите <code>id</code>, <code>customer_id</code>, <code>order_date</code>, <code>total</code>, <code>running_total</code>. Отсортируйте по <code>customer_id</code>, затем по <code>order_date</code>, затем по <code>id</code>.',
    starter: 'SELECT id, customer_id, order_date, total,\n       -- SUM(total) OVER (PARTITION BY ... ORDER BY ...) AS running_total\nFROM orders\nORDER BY customer_id, order_date, id\n;',
    solution: 'SELECT id, customer_id, order_date, total,\n       SUM(total) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS running_total\nFROM orders\nORDER BY customer_id, order_date, id;',
    ordered: true,
    hint: 'PARTITION BY customer_id — окно заново начинается у каждого клиента; ORDER BY order_date, id внутри окна задаёт порядок накопления (и делает результат детерминированным).'
  },
  quiz: [
    { q: 'Главное отличие оконной функции от GROUP BY:', options: ['Никакого', 'Оконная функция не схлопывает строки — значение добавляется к каждой строке', 'Оконная функция быстрее', 'GROUP BY нельзя с агрегатами'], answer: 1, explain: 'GROUP BY: 1 строка на группу. OVER(): столько же строк, сколько было, плюс новая колонка.' },
    { q: 'RANK() при равных значениях: 1, 1, ...?', options: ['2', '3', '1', 'NULL'], answer: 1, explain: 'RANK: 1, 1, 3 — после дубля идёт пропуск. DENSE_RANK дал бы 1, 1, 2.' },
    { q: 'Чем ROW_NUMBER отличается от RANK?', options: ['Ничем', 'ROW_NUMBER всегда уникальные последовательные номера без пропусков', 'ROW_NUMBER работает только без ORDER BY', 'ROW_NUMBER считает количество'], answer: 1, explain: 'ROW_NUMBER не «уважает» равенства — каждый строке свой номер.' },
    { q: 'Что вернёт LAG(total) OVER (ORDER BY order_date)?', options: ['Сумму предыдущих строк', 'Значение total у предыдущей строки окна', 'Следующую строку', 'Среднее окна'], answer: 1, explain: 'LAG — «отстать»: значение N-1-й строки; LEAD — наоборот, N+1-й.' }
  ]
});

LESSONS.push({
  id: 'l9',
  num: 9,
  title: 'Даты и текст в SQL',
  subtitle: 'Периоды, группировка по месяцам, строковые функции',
  theory: `
    <h3>Как в SQL хранятся даты</h3>
    <div class="table-wrap"><table>
      <tr><th>СУБД</th><th>Тип</th><th>Пример</th></tr>
      <tr><td>PostgreSQL</td><td><code>DATE</code>, <code>TIMESTAMP</code></td><td>2026-03-05, 2026-03-05 14:30</td></tr>
      <tr><td>SQLite</td><td><code>TEXT</code> ISO-8601</td><td>'2026-03-05'</td></tr>
      <tr><td>BigQuery</td><td><code>DATE</code>, <code>TIMESTAMP</code></td><td>2026-03-05</td></tr>
    </table></div>
    <p>Формат <code>YYYY-MM-DD</code> сортируется и сравнивается лексикографически — поэтому в SQLite <code>WHERE order_date &gt;= '2026-03-01'</code> работает как сравнение дат.</p>

    <h3>Функции дат: диалекты</h3>
    <div class="table-wrap"><table>
      <tr><th>Задача</th><th>SQLite (учебник)</th><th>PostgreSQL</th><th>BigQuery</th></tr>
      <tr><td>год-месяц</td><td><code>strftime('%Y-%m', d)</code></td><td><code>TO_CHAR(d, 'YYYY-MM')</code> / <code>DATE_TRUNC('month', d)</code></td><td><code>FORMAT_DATE('%Y-%m', d)</code></td></tr>
      <tr><td>год / месяц</td><td><code>CAST(strftime('%Y', d) AS INT)</code></td><td><code>EXTRACT(YEAR FROM d)</code></td><td><code>EXTRACT(YEAR FROM d)</code></td></tr>
      <tr><td>сдвиг даты</td><td><code>date(d, '+7 days')</code></td><td><code>d + INTERVAL '7 days'</code></td><td><code>DATE_ADD(d, INTERVAL 7 DAY)</code></td></tr>
      <tr><td>разность в днях</td><td><code>julianday(d2) - julianday(d1)</code></td><td><code>d2 - d1</code></td><td><code>DATE_DIFF(d2, d1, DAY)</code></td></tr>
    </table></div>
    <p>Группировка по месяцам — базовый приём для time series и дашбордов:</p>
    <pre><code>SELECT strftime('%Y-%m', order_date) AS month, SUM(total) AS revenue
FROM orders GROUP BY month ORDER BY month;</code></pre>

    <h3>Текстовые функции</h3>
    <div class="table-wrap"><table>
      <tr><th>Операция</th><th>SQLite / стандарт</th><th>PostgreSQL</th></tr>
      <tr><td>склейка</td><td><code>a || ' ' || b</code></td><td><code>a || ' ' || b</code> или <code>CONCAT</code></td></tr>
      <tr><td>длина</td><td><code>LENGTH(s)</code></td><td><code>LENGTH(s)</code></td></tr>
      <tr><td>регистр</td><td><code>UPPER(s)</code>, <code>LOWER(s)</code></td><td>то же</td></tr>
      <tr><td>обрезка</td><td><code>TRIM(s)</code></td><td><code>TRIM(s)</code></td></tr>
      <tr><td>подстрока</td><td><code>SUBSTR(s, 1, 5)</code></td><td><code>SUBSTRING(s FROM 1 FOR 5)</code></td></tr>
      <tr><td>замена</td><td><code>REPLACE(s, 'а', 'о')</code></td><td><code>REPLACE(s, 'а', 'о')</code></td></tr>
    </table></div>
  `,
  examples: [
    { title: 'Заказы и выручка по месяцам', sql: "SELECT strftime('%Y-%m', order_date) AS month,\n       COUNT(*) AS orders_count,\n       ROUND(SUM(total), 2) AS revenue\nFROM orders\nGROUP BY month\nORDER BY month;" },
    { title: 'Сдвиг даты на 7 дней', sql: "SELECT id, order_date, date(order_date, '+7 days') AS plus_week\nFROM orders\nORDER BY order_date\nLIMIT 5;" },
    { title: 'Текст: конкатенация и длина', sql: "SELECT name || ' (' || category || ')' AS label,\n       LENGTH(name) AS name_len\nFROM products\nLIMIT 6;" },
    { title: 'Год и месяц отдельными полями', sql: "SELECT CAST(strftime('%Y', order_date) AS INTEGER) AS yr,\n       CAST(strftime('%m', order_date) AS INTEGER) AS mo,\n       COUNT(*) AS cnt\nFROM orders\nGROUP BY yr, mo\nORDER BY yr, mo;" }
  ],
  task: {
    intro: 'Соберите помесячный отчёт: для каждого месяца 2026 года — <code>month</code> (формат <code>YYYY-MM</code>), <code>orders_count</code> (число заказов) и <code>revenue</code> (сумма <code>total</code>, округлите до 2 знаков). Отсортируйте по месяцу по возрастанию.',
    starter: "SELECT strftime('%Y-%m', order_date) AS month,\n       COUNT(*) AS orders_count,\n       -- ROUND(SUM(total), 2) AS revenue\nFROM orders\nGROUP BY -- по чему группируем?\nORDER BY -- по возрастанию месяца\n;",
    solution: "SELECT strftime('%Y-%m', order_date) AS month,\n       COUNT(*) AS orders_count,\n       ROUND(SUM(total), 2) AS revenue\nFROM orders\nGROUP BY month\nORDER BY month;",
    ordered: true,
    hint: 'GROUP BY month можно писать по алиасу (и в SQLite, и в PostgreSQL он уже вычислен). Формат месяца даёт strftime(\'%Y-%m\', order_date).'
  },
  quiz: [
    { q: "Почему в SQLite можно писать WHERE order_date > '2026-01-01'?", options: ['Только для високосных годов', 'Даты хранятся в формате YYYY-MM-DD, лексикографический порядок совпадает с хронологией', 'SQLite сам превращает строки в даты', 'Это работает только с индексом'], answer: 1, explain: 'ISO-формат специально сделан так, что строковое сравнение = хронологическое.' },
    { q: "Что вернёт strftime('%Y-%m', '2026-03-05')?", options: ['2026-03', '05-03-2026', '2026', 'March2026'], answer: 0, explain: '%Y — год, %m — месяц с ведущим нулём.' },
    { q: 'Как «склеить» две строки в SQLite?', options: ['CONCAT(a, b) — только так', "a || b", 'a + b', 'JOIN(a, b)'], answer: 1, explain: 'Оператор || — конкатенация (в PostgreSQL работает и CONCAT(a, b)).' },
    { q: 'Между 2026-01-01 и 2026-01-31 включительно попадёт...', options: ['только 01.01', 'весь январь', 'февраль', 'ничего'], answer: 1, explain: 'BETWEEN включает обе границы — 31 января последний день периода.' }
  ]
});

LESSONS.push({
  id: 'l10',
  num: 10,
  title: 'Практика: метрики и воронка',
  subtitle: 'Собираем всё: воронка, антиджойн, конверсия, чек-лист аналитика',
  theory: `
    <h3>Как аналитик превращает задачу в запрос</h3>
    <ol>
      <li><b>Уточните метрику</b>: «выручка» = SUM(quantity × unit_price)? или SUM(total)? Считаем за какой период?</li>
      <li><b>Определите гранулярность</b>: строка результата = месяц? клиент? товар?</li>
      <li><b>Соберите шагами</b> (CTE): базовая выборка → фильтры → агрегат → сортировка.</li>
      <li><b>Проверьте результат</b>: NULL, дубли, «а что с клиентами без заказов?», сумма сходится с выручкой.</li>
    </ol>

    <h3>Воронка (funnel)</h3>
    <p>Последовательность шагов, которые проходят пользователи: <code>view → cart → checkout → purchase</code>. Считаем <b>уникальных</b> пользователей на каждом шаге:</p>
    <pre><code>SELECT event_type,
       COUNT(DISTINCT user_id) AS users
FROM user_events
GROUP BY event_type
ORDER BY CASE event_type
           WHEN 'view' THEN 1 WHEN 'cart' THEN 2
           WHEN 'checkout' THEN 3 WHEN 'purchase' THEN 4
         END;</code></pre>
    <p><code>COUNT(DISTINCT user_id)</code> — пользователь с пятью просмотрами считается один раз. Конверсия — следующий шаг: <code>100.0 * purchase / view</code> (умножаем на 1.0/100.0, чтобы деление было дробным).</p>

    <h3>Антиджойн — «кого нет»</h3>
    <pre><code>-- клиенты, у которых НЕТ заказов
SELECT c.name FROM customers c
WHERE c.id NOT IN (SELECT customer_id FROM orders);

-- то же через LEFT JOIN + проверка на NULL
SELECT c.name FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;</code></pre>
    <p>Типовые задачи: клиенты без заказов, товары без продаж, сотрудники без проектов, дни без транзакций.</p>

    <h3>Чек-лист перед сдачей запроса</h3>
    <ul>
      <li>✅ Есть ли <code>ORDER BY</code> — если порядок важен?</li>
      <li>✅ Что происходит с NULL: <code>COALESCE</code>, <code>IS NULL</code>?</li>
      <li>✅ <code>DISTINCT</code> там, где нужны уникальные значения?</li>
      <li>✅ Период задан однозначно (<code>&gt;=</code> и <code>&lt;</code> вместо «примерно»)?</li>
      <li>✅ Сумма по частям совпадает с общей метрикой (перекрёстная проверка)?</li>
      <li>✅ Нет лишних строк из JOIN «многие-ко-многим» (проверьте <code>COUNT(*)</code> до и после)?</li>
    </ul>
  `,
  examples: [
    { title: 'Воронка по уникальным пользователям', sql: "SELECT event_type,\n       COUNT(DISTINCT user_id) AS users\nFROM user_events\nGROUP BY event_type\nORDER BY CASE event_type WHEN 'view' THEN 1 WHEN 'cart' THEN 2\n                          WHEN 'checkout' THEN 3 WHEN 'purchase' THEN 4 END;" },
    { title: 'Конверсия view → purchase', sql: "WITH f AS (\n  SELECT COUNT(DISTINCT CASE WHEN event_type = 'view' THEN user_id END) AS viewers,\n         COUNT(DISTINCT CASE WHEN event_type = 'purchase' THEN user_id END) AS buyers\n  FROM user_events\n)\nSELECT viewers, buyers, ROUND(100.0 * buyers / viewers, 1) AS conv_pct FROM f;" },
    { title: 'Антиджойн: клиенты без заказов', sql: 'SELECT c.name, c.city\nFROM customers c\nWHERE c.id NOT IN (SELECT customer_id FROM orders);' },
    { title: 'Средний чек по статусам', sql: "SELECT status,\n       COUNT(*) AS orders,\n       ROUND(AVG(total), 2) AS avg_check\nFROM orders\nGROUP BY status\nORDER BY avg_check DESC;" }
  ],
  task: {
    intro: 'Постройте <b>воронку сайта</b>: сколько уникальных пользователей (<code>users</code>) на каждом шаге <code>view → cart → checkout → purchase</code>. Столбцы: <code>event_type</code>, <code>users</code>. Отсортируйте строки <b>в порядке шагов воронки</b> (view, cart, checkout, purchase — не по алфавиту и не по числу).',
    starter: "SELECT event_type,\n       -- COUNT(DISTINCT user_id) AS users\nFROM user_events\nGROUP BY event_type\nORDER BY -- порядок шагов воронки\n;",
    solution: "SELECT event_type,\n       COUNT(DISTINCT user_id) AS users\nFROM user_events\nGROUP BY event_type\nORDER BY CASE event_type WHEN 'view' THEN 1 WHEN 'cart' THEN 2\n                          WHEN 'checkout' THEN 3 WHEN 'purchase' THEN 4 END;",
    checkColumns: true,
    ordered: true,
    hint: 'Сортировать можно по выражению: ORDER BY CASE event_type WHEN \'view\' THEN 1 ... END. Уникальные пользователи — COUNT(DISTINCT user_id).'
  },
  quiz: [
    { q: 'Зачем COUNT(DISTINCT user_id) в воронке?', options: ['Чтобы быстрее', 'Пользователь с многими событиями считается один раз', 'Чтобы отбросить NULL', 'DISTINCT всегда обязателен в GROUP BY'], answer: 1, explain: 'Метрика «пользователи» — про людей, а не про события: нужны уникальные id.' },
    { q: 'Что вернёт WHERE id NOT IN (SELECT ...)?', options: ['Только совпадения', 'Строки, которых нет в подзапросе (антиджойн)', 'Все строки', 'Ошибку, если подзапрос пуст'], answer: 1, explain: 'NOT IN — классический антиджойн. Осторожно: один NULL в подзапросе ломает NOT IN — безопаснее NOT EXISTS.' },
    { q: 'Почему 100.0 * buyers / viewers, а не 100 * buyers / viewers?', options: ['Разницы нет', '100.0 деление дробное, иначе может быть целочисленное деление', 'Так быстрее', 'Требование SQL-стандарта'], answer: 1, explain: 'В целочисленных типах 100*b/v может отбросить дробную часть (в зависимости от типа). 100.0 гарантирует дробное деление.' },
    { q: 'Что ПЕРВЫМ делает аналитик, получив задачу «посчитать выручку»?', options: ['Сразу пишет SELECT', 'Уточняет определение метрики, период и гранулярность', 'Ставит индекс', 'Делает SELECT *'], answer: 1, explain: '90% ошибок в отчётах — это разные трактовки «выручки» и периода, а не синтаксис.' }
  ]
});

/* ---------- Урок 11: вторая учебная база «Стройка» ---------- */
LESSONS.push({
  id: 'l11',
  num: 11,
  title: 'SQL на стройке: план/факт и оплаты',
  subtitle: 'Строительные работы, отставание от плана и доля оплаченных сумм',
  database: 'stroy',
  theory: `
    <h3>План и факт</h3>
    <p><b>План</b> — сколько работы нужно выполнить, он хранится в <code>plan_qty</code>. <b>Факт</b> — сколько выполнено фактически, он хранится в <code>fact_qty</code>. Единица измерения указана в <code>unit</code>.</p>
    <p><b>Процент выполнения</b> считается по формуле <code>100.0 * fact_qty / plan_qty</code>. Множитель <code>100.0</code> нужен, чтобы получить дробное значение, а <code>ROUND(..., 1)</code> оставляет один знак после запятой.</p>
    <p><b>Отставание</b> по количеству — это <code>plan_qty - fact_qty</code>. Если факт меньше плана, работа требует внимания.</p>

    <h3>Доля оплат</h3>
    <p>Платежи хранятся отдельно в таблице <code>payments</code>. Доля оплат по объекту — это сумма платежей, делённая на сумму фактических работ:</p>
    <pre><code>100.0 * SUM(payments.amount) / SUM(works.fact_amount)</code></pre>
    <p>Если платежей нет, сумма платежей равна нулю. Для объектов без платежей используйте <code>LEFT JOIN</code> или отдельные CTE, чтобы объект не исчез из результата.</p>

    <h3>База «Стройка»</h3>
    <p>В ней три таблицы: <code>objects</code> — объекты, <code>works</code> — работы с планом и фактом, <code>payments</code> — платежи по объектам. Урок открыт на этой базе автоматически; в песочнице можно переключаться между «Академией» и «Стройкой».</p>
    <div class="note">📅 Для примера просроченных работ используется контрольная дата <code>2026-12-25</code>, поэтому результат не зависит от дня запуска.</div>
  `,
  examples: [
    { title: 'Просроченные работы (на 25.12.2026)', sql: "SELECT w.id, o.name AS object_name, w.work_type, w.due_date, w.done_date\nFROM works w\nJOIN objects o ON o.id = w.object_id\nWHERE w.due_date < '2026-12-25'\n  AND (w.done_date IS NULL OR w.done_date > w.due_date)\nORDER BY w.due_date, w.id;" },
    { title: 'Объекты, где факт ниже плана', sql: 'SELECT DISTINCT o.name\nFROM objects o\nJOIN works w ON w.object_id = o.id\nWHERE w.fact_qty < w.plan_qty\nORDER BY o.name;' },
    { title: 'Топ подрядчиков по сумме факта', sql: 'SELECT contractor, SUM(fact_amount) AS fact_total\nFROM works\nGROUP BY contractor\nORDER BY fact_total DESC;' },
    { title: 'Доля платежей по объектам', sql: "WITH fact AS (\n  SELECT object_id, SUM(fact_amount) AS fact_total\n  FROM works\n  GROUP BY object_id\n), paid AS (\n  SELECT object_id, SUM(amount) AS paid_total\n  FROM payments\n  GROUP BY object_id\n)\nSELECT o.name,\n       COALESCE(p.paid_total, 0) AS paid_total,\n       f.fact_total,\n       ROUND(100.0 * COALESCE(p.paid_total, 0) / f.fact_total, 1) AS payment_pct\nFROM objects o\nJOIN fact f ON f.object_id = o.id\nLEFT JOIN paid p ON p.object_id = o.id\nORDER BY o.id;" },
    { title: 'Работы без done_date', sql: 'SELECT w.id, o.name AS object_name, w.work_type, w.due_date, w.contractor\nFROM works w\nJOIN objects o ON o.id = w.object_id\nWHERE w.done_date IS NULL\nORDER BY w.due_date, w.id;' }
  ],
  task: {
    intro: 'Для каждой работы, где факт меньше плана, выведите <code>object_name</code>, <code>work_type</code>, <code>completion_pct</code> (процент выполнения с одним знаком) и <code>lag_qty</code> (plan_qty − fact_qty). Отсортируйте по <code>lag_qty</code> по убыванию, при равенстве — по <code>work_type</code> по возрастанию.',
    starter: 'SELECT o.name AS object_name,\n       w.work_type,\n       w.plan_qty - w.fact_qty AS lag_qty\nFROM objects o\nJOIN works w ON w.object_id = o.id\nWHERE w.fact_qty < w.plan_qty\nORDER BY lag_qty DESC;',
    solution: 'SELECT o.name AS object_name,\n       w.work_type,\n       ROUND(100.0 * w.fact_qty / w.plan_qty, 1) AS completion_pct,\n       w.plan_qty - w.fact_qty AS lag_qty\nFROM objects o\nJOIN works w ON w.object_id = o.id\nWHERE w.fact_qty < w.plan_qty\nORDER BY lag_qty DESC, w.work_type ASC;',
    checkColumns: true,
    ordered: true,
    hint: 'Процент: ROUND(100.0 * fact_qty / plan_qty, 1). Отставание: plan_qty - fact_qty. Для устойчивого порядка добавьте secondary ORDER BY work_type ASC.'
  },
  quiz: []
});

/* ---------- Шпаргалка ---------- */
LESSONS.push({
  id: 'cheat',
  num: '★',
  title: 'Шпаргалка SQL',
  subtitle: 'Порядок выполнения, синтаксис, быстрый справочник',
  type: 'cheat',
  theory: `
    <h3>Порядок выполнения SELECT (запомни наизусть)</h3>
    <pre><code>5. SELECT   — какие столбцы/вычисления
6. FROM     — откуда строки (+ JOIN)
1. WHERE    — фильтр строк до группировки
2. GROUP BY — группировка
3. HAVING   — фильтр по агрегатам
4. ORDER BY — сортировка результата
7. LIMIT    — ограничение строк</code></pre>
    <p><small>Цифры — реальный порядок исполнения; SELECT написан первым, но выполняется почти последним. Поэтому в WHERE нельзя алиас из SELECT (в стандарте), а в ORDER BY — можно.</small></p>

    <h3>JOIN в одну картинку</h3>
    <pre><code>INNER JOIN   : только пересечение          A ∩ B
LEFT JOIN    : всё из A + совпадения       A ∪ (A ∩ B)
RIGHT JOIN   : всё из B + совпадения       B ∪ (A ∩ B)
FULL JOIN    : всё из обоих                A ∪ B
CROSS JOIN   : декартово произведение      A × B
SELF JOIN    : таблица с самой собой (руководитель, иерархия)</code></pre>

    <h3>Шаблоны запросов</h3>
    <div class="table-wrap"><table>
      <tr><th>Задача</th><th>Шаблон</th></tr>
      <tr><td>Агрегат по группам</td><td><code>SELECT g, COUNT(*), SUM(x) FROM t GROUP BY g HAVING ...</code></td></tr>
      <tr><td>Топ-N в группе</td><td><code>ROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC) ≤ N</code></td></tr>
      <tr><td>Накопительный итог</td><td><code>SUM(x) OVER (PARTITION BY g ORDER BY d)</code></td></tr>
      <tr><td>Δ к прошлому периоду</td><td><code>x - LAG(x) OVER (ORDER BY d)</code></td></tr>
      <tr><td>Доля от общей суммы</td><td><code>100.0 * x / SUM(x) OVER ()</code></td></tr>
      <tr><td>Первый заказ клиента</td><td><code>ROW_NUMBER() OVER (PARTITION BY customer ORDER BY date) = 1</code></td></tr>
      <tr><td>Дубликаты</td><td><code>GROUP BY id HAVING COUNT(*) > 1</code> или окно</td></tr>
      <tr><td>«Кого нет»</td><td><code>NOT EXISTS / LEFT JOIN ... WHERE b.id IS NULL</code></td></tr>
      <tr><td>Среднее по подгруппе</td><td><code>AVG(x) OVER (PARTITION BY g)</code> рядом со строкой</td></tr>
    </table></div>

    <h3>Операторы и функции</h3>
    <div class="table-wrap"><table>
      <tr><th>Область</th><th>Палитра</th></tr>
      <tr><td>Фильтры</td><td><code>=, &lt;&gt;, &lt;, &gt;, BETWEEN, IN, LIKE, IS NULL, AND/OR/NOT</code></td></tr>
      <tr><td>Агрегаты</td><td><code>COUNT, SUM, AVG, MIN, MAX</code></td></tr>
      <tr><td>Окна</td><td><code>ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, SUM/AVG OVER</code></td></tr>
      <tr><td>Логика</td><td><code>CASE WHEN ... THEN ... ELSE ... END</code></td></tr>
      <tr><td>Числа</td><td><code>ROUND(x, n), ABS(x), CAST(x AS INTEGER), x % y</code></td></tr>
      <tr><td>Текст</td><td><code>LENGTH, UPPER, LOWER, TRIM, SUBSTR(s, start, len), REPLACE, ||</code></td></tr>
      <tr><td>Шаблоны</td><td><code>GLOB ('ООО*')</code>; в SQLite нет <code>REGEXP</code> (PostgreSQL — <code>~</code>, MySQL — <code>REGEXP</code>)</td></tr>
      <tr><td>Множества</td><td><code>UNION, UNION ALL, INTERSECT, EXCEPT</code></td></tr>
      <tr><td>DML</td><td><code>INSERT INTO t (...) VALUES (...); UPDATE t SET ... WHERE ...; DELETE FROM t WHERE ...</code></td></tr>
      <tr><td>DDL</td><td><code>CREATE TABLE, ALTER TABLE ... ADD COLUMN, DROP TABLE, CREATE [TEMP] VIEW, CREATE INDEX ... ON t(col), DROP INDEX</code></td></tr>
      <tr><td>Ключи и связи</td><td><code>PRIMARY KEY, FOREIGN KEY</code>; 1:N — FK в дочерней таблице; M:N — через таблицу-связку (<code>order_items</code>)</td></tr>
      <tr><td>Нормализация</td><td>1NF — атомарно; 2NF — нет частичной зависимости; 3NF — нет транзитивной зависимости</td></tr>
      <tr><td>Пагинация</td><td><code>LIMIT n OFFSET m</code></td></tr>
      <tr><td>Даты (SQLite)</td><td><code>date(), datetime(), strftime('%Y-%m', d), date(d, '+7 days')</code></td></tr>
      <tr><td>Чистка</td><td><code>COALESCE, NULLIF, TRIM, CAST</code></td></tr>
    </table></div>

    <h3>Множества</h3>
    <p><code>UNION</code> объединяет результаты и убирает дубли, <code>UNION ALL</code> сохраняет все строки. <code>INTERSECT</code> оставляет общие строки, <code>EXCEPT</code> — строки первого запроса без второго; количество столбцов должно совпадать.</p>

    <h3>DDL и DML</h3>
    <p><b>DML</b> меняет данные:</p>
    <pre><code>INSERT INTO t (col1, col2) VALUES (1, 'a');
UPDATE t SET col1 = 2 WHERE id = 1;
DELETE FROM t WHERE id = 1;</code></pre>
    <p><b>DDL</b> меняет структуру базы:</p>
    <pre><code>CREATE TABLE t (id INTEGER PRIMARY KEY, col1 TEXT);
ALTER TABLE t ADD COLUMN col2 TEXT;
DROP TABLE t;
CREATE VIEW v AS SELECT ...;
CREATE TEMP VIEW tv AS SELECT ...;
CREATE INDEX idx ON t(col1);
DROP INDEX idx;</code></pre>

    <h3>Ключи и связи</h3>
    <p><code>PRIMARY KEY</code> уникально идентифицирует строку, <code>FOREIGN KEY</code> ссылается на ключ другой таблицы.</p>
    <ul>
      <li><code>1:N</code> — внешний ключ (<code>FK</code>) находится в дочерней таблице;</li>
      <li><code>M:N</code> — через таблицу-связку, например <code>order_items</code>.</li>
    </ul>

    <h3>Нормализация</h3>
    <ul>
      <li><code>1NF</code> — атомарные значения, без повторяющихся групп;</li>
      <li><code>2NF</code> — нет частичной зависимости от составного ключа;</li>
      <li><code>3NF</code> — нет транзитивной зависимости.</li>
    </ul>

    <h3>Сравнение диалектов</h3>
    <div class="table-wrap"><table>
      <tr><th>Задача</th><th>SQLite</th><th>PostgreSQL</th><th>BigQuery</th><th>MySQL</th></tr>
      <tr><td>ЛИМИТ</td><td><code>LIMIT n</code></td><td><code>LIMIT n</code></td><td><code>LIMIT n</code></td><td><code>LIMIT n</code></td></tr>
      <tr><td>Строки</td><td><code>'текст'</code></td><td><code>'текст'</code> / E'...'</td><td><code>'текст'</code></td><td><code>'текст'</code></td></tr>
      <tr><td>Месяц</td><td><code>strftime('%Y-%m', d)</code></td><td><code>DATE_TRUNC('month', d)</code></td><td><code>DATE_TRUNC(d, MONTH)</code></td><td><code>DATE_FORMAT(d, '%Y-%m')</code></td></tr>
      <tr><td>Булево</td><td>0/1</td><td><code>TRUE/FALSE</code></td><td><code>TRUE/FALSE</code></td><td><code>TRUE/FALSE</code></td></tr>
      <tr><td>Конкатенация</td><td><code>a || b</code></td><td><code>a || b</code></td><td><code>CONCAT(a, b)</code></td><td><code>CONCAT(a, b)</code></td></tr>
      <tr><td>Промежуточные выборки</td><td>WITH</td><td>WITH</td><td>WITH</td><td>WITH (8.0+)</td></tr>
      <tr><td>REGEXP</td><td>нет (GLOB)</td><td><code>~</code></td><td><code>REGEXP_CONTAINS</code></td><td><code>REGEXP</code></td></tr>
    </table></div>
  `,
  quiz: []
});

/* ---------- Собеседование ---------- */
LESSONS.push({
  id: 'interview',
  num: '☺',
  title: 'Собеседование',
  subtitle: 'Типовые вопросы junior-аналитика + чек-лист подготовки',
  type: 'interview',
  theory: `
    <h3>Частые вопросы — ответь вслух, потом открой</h3>

    <details><summary><b>1. Чем INNER JOIN отличается от LEFT JOIN?</b></summary>
      <p>INNER возвращает только строки с совпадением в обеих таблицах. LEFT — все строки левой таблицы, а там, где пары нет, столбцы правой равны NULL. На практике: «все клиенты» (включая тех, кто не покупал) — это LEFT + COALESCE.</p></details>

    <details><summary><b>2. Чем WHERE отличается от HAVING?</b></summary>
      <p>WHERE фильтрует строки <b>до</b> GROUP BY, поэтому в нём нельзя использовать агрегаты (COUNT(*) и т.п.). HAVING фильтрует уже сгруппированные результаты: HAVING COUNT(*) > 5.</p></details>

    <details><summary><b>3. Что будет с WHERE col = NULL?</b></summary>
      <p>Ничего не найдёт: сравнение с NULL даёт неизвестно. Нужно <code>col IS NULL</code>. И помните: NULL не равен даже самому себе, COUNT(col) не считает NULL, а COALESCE(col, 0) подставляет значение по умолчанию.</p></details>

    <details><summary><b>4. RANK vs DENSE_RANK vs ROW_NUMBER?</b></summary>
      <p>ROW_NUMBER — уникальные номера 1,2,3 (равные значения получают разные). RANK — одинаковые ранги с пропуском: 1,1,3. DENSE_RANK — без пропусков: 1,1,2. На собеседовании обычно просят назвать разницу и пример: «место в рейтинге с учётом ничьих».</p></details>

    <details><summary><b>5. Чем оконная функция отличается от GROUP BY?</b></summary>
      <p>GROUP BY схлопывает строки: одна строка на группу. Оконная функция считает, но оставляет все строки — значение добавляется рядом с каждой записью (ранг, накопительная сумма, значение прошлого периода).</p></details>

    <details><summary><b>6. Как найти дубликаты?</b></summary>
      <pre><code>SELECT email, COUNT(*) AS cnt
FROM users
GROUP BY email
HAVING COUNT(*) > 1;</code></pre>
      <p>Или через окно: <code>ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)</code> и отобрать rn > 1 (чтобы удалить лишние, оставив первый).</p></details>

    <details><summary><b>7. Как получить топ-3 товара по выручке в каждой категории?</b></summary>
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
WHERE rn <= 3;</code></pre></details>

    <details><summary><b>8. Что такое транзакция ACID?</b></summary>
      <p>ACID: Atomicity (всё или ничего), Consistency (база остаётся в допустимом состоянии), Isolation (параллельные транзакции не мешают друг другу), Durability (зафиксированное сохранено). Аналитику достаточно понимать BEGIN/COMMIT/ROLLBACK и почему чтение «неполных» данных другим запросом — опасность.</p></details>

    <details><summary><b>9. Что такое индекс и когда он помогает?</b></summary>
      <p>Индекс — структура (обычно B-tree) для быстрого поиска по столбцу: WHERE, JOIN, ORDER BY по проиндексированному столбцу. Минус: замедляет INSERT/UPDATE и занимает память. Аналитику отвечают: индексы на ключи фильтров и JOIN, на колоночных дата-складах индексы делают иначе.</p></details>

    <details><summary><b>10. BIG-запрос «завис» — что делаешь?</b></summary>
      <p>EXPLAIN/EXPLAIN ANALYZE → смотрю план: full scan? несогласованные типы из-за которых не используется индекс? cartesian join? Дальше: сужаю период, убираю SELECT *, проверяю JOIN-условия, переписываю подзапрос в CTE, кэширую промежуточные результаты.</p></details>

    <details><summary><b>11. Чем аналитик в BigQuery отличается от работы в PostgreSQL?</b></summary>
      <p>BigQuery — колоночный дата-склад: нет транзакций и индексов в привычном смысле, стоимость = объём сканируемых данных (не SELECT *!), свои функции дат и оконные работают иначе в части frame-синтаксиса. Синтаксис близок к стандарту, но функции — Google-овские.</p></details>

    <details><summary><b>12. Расскажи о своём сложном запросе / проекте</b></summary>
      <p>Формула: задача бизнеса → данные и ограничения → что я считал (метрика, гранулярность) → подводные камни (NULL, дубли, часовые пояса) → результат и как им пользуются. Готовь конкретику: периоды, объёмы, инструменты (SQL, Excel/BI, Python — если есть).</p></details>

    <details><summary><b>13. Что такое нормализация? Какие нормальные формы знаешь?</b></summary>
      <p>Нормализация убирает избыточность и аномалии: <code>1NF</code> — атомарные значения и нет повторяющихся групп; <code>2NF</code> — нет частичной зависимости от составного ключа; <code>3NF</code> — неключевые поля зависят только от ключа (без транзитивных зависимостей); дальше — <code>BCNF</code>. Витрины для аналитики часто денормализуют сознательно — ради скорости чтения.</p></details>

    <details><summary><b>14. Чем PRIMARY KEY отличается от FOREIGN KEY?</b></summary>
      <p><code>PK</code> уникально идентифицирует строку и не может быть <code>NULL</code>; <code>FK</code> ссылается на <code>PK</code> другой таблицы и держит целостность связи. В <code>orders</code>: <code>id</code> — <code>PK</code>, <code>customer_id</code> — <code>FK</code> на <code>customers.id</code>.</p></details>

    <details><summary><b>15. Что такое ER-модель (ERD) и зачем она аналитику?</b></summary>
      <p>Схема «сущность–связь»: таблицы, ключи, связи <code>1:1</code> / <code>1:N</code> / <code>M:N</code>. Помогает правильно соединять таблицы и не получать дубли в <code>JOIN</code>.</p></details>

    <details><summary><b>16. Чем VIEW отличается от таблицы?</b></summary>
      <p><code>VIEW</code> — сохранённый запрос с именем, своих данных не хранит: при обращении подставляет актуальные данные таблиц. Плюс — упрощает сложные запросы и скрывает структуру; минус — может быть медленным, если за ним тяжёлый <code>JOIN</code>.</p></details>

    <details><summary><b>17. Чем UNION отличается от UNION ALL? А INTERSECT и EXCEPT?</b></summary>
      <p><code>UNION</code> объединяет и убирает дубли, <code>UNION ALL</code> оставляет все строки (быстрее). <code>INTERSECT</code> — только общие строки, <code>EXCEPT</code> — строки первого запроса без второго. Условие: одинаковое число столбцов.</p></details>

    <details><summary><b>18. DELETE, TRUNCATE и DROP — в чём разница?</b></summary>
      <p><code>DELETE</code> удаляет строки (можно с <code>WHERE</code>, откатывается транзакцией); <code>TRUNCATE</code> быстро очищает всю таблицу (в SQLite его нет); <code>DROP</code> удаляет таблицу целиком вместе со структурой.</p></details>

    <details><summary><b>19. Что такое LIMIT и OFFSET? Как вывести 3-ю страницу по 20 строк?</b></summary>
      <p><code>LIMIT</code> — сколько строк взять, <code>OFFSET</code> — сколько пропустить. Третья страница: <code>ORDER BY ... LIMIT 20 OFFSET 40</code>.</p></details>

    <details><summary><b>20. Что делает EXPLAIN QUERY PLAN и когда индекс вреден?</b></summary>
      <p>Показывает план: <code>SCAN</code> (перебор) или <code>SEARCH USING INDEX</code>. Индекс вреден на маленьких таблицах и при частых <code>INSERT/UPDATE/DELETE</code>; полезен в <code>WHERE/JOIN</code> по колонке с высокой селективностью.</p></details>

    <details><summary><b>21. Чем DDL отличается от DML?</b></summary>
      <p><code>DDL</code> меняет структуру (<code>CREATE/ALTER/DROP</code>), <code>DML</code> — данные (<code>INSERT/UPDATE/DELETE</code>), <code>SELECT</code> — <code>DQL</code>. Транзакциями откатывается <code>DML</code>, <code>DDL</code> — в большинстве СУБД нет.</p></details>

    <h3>Тестовое задание: типичный набор</h3>
    <p>На junior-позицию чаще всего просят 3–5 запросов по схеме «магазин/банк/приложение»:</p>
    <ol>
      <li>выручка и заказы по месяцам;</li>
      <li>топ-N клиентов/товаров с оконной функцией;</li>
      <li>средний чек, доля отмен, конверсия воронки;</li>
      <li>сегментация (CASE) или когорта первого заказа;</li>
      <li>антиджойн «кого нет».</li>
    </ol>
    <p>Все пять типов ты уже решал в уроках 1–10. Пройди их ещё раз в «Песочнице» без подсказок — это и есть репетиция тестового.</p>

    <h3>Чек-лист подготовки к собеседованию</h3>
    <ul>
      <li>✅ Проходишь уроки 1–10 и решаешь задания без подсказок;</li>
      <li>✅ Помнишь порядок выполнения SELECT и разницу WHERE/HAVING;</li>
      <li>✅ Умеешь объяснить RANK/DENSE_RANK/ROW_NUMBER словами и на пальцах;</li>
      <li>✅ Написал руками 5+ оконных функций и 3+ CTE;</li>
      <li>✅ Знаешь свой диалект (Postgres/BigQuery) и 2–3 его функции дат;</li>
      <li>✅ Готов рассказ про проект по формуле «задача → данные → запрос → вывод»;</li>
      <li>✅ Понимаешь, что такое индекс, EXPLAIN, транзакция ACID (ответы выше).</li>
    </ul>
    <div class="note">🎯 Порядок тренировки: уроки → «Песочница» с придуманными вопросами («а сколько заказов в апреле?») → тестовое задание на время (40–60 минут) → собеседование.</div>
  `,
  quiz: []
});

/* ---------- Мой прогресс ---------- */
LESSONS.push({
  id: 'stats',
  num: '✓',
  title: 'Мой прогресс',
  subtitle: 'Сводка по урокам, заданиям и квизам',
  type: 'stats',
  theory: '',
  quiz: []
});
