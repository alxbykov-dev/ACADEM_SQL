/* Дополнительные примеры к урокам — ещё больше практики */

(function () {
  var EXTRA = {
    l1: [
      { title: 'Сколько вообще заказов?', sql: 'SELECT COUNT(*) AS orders_total FROM orders;' },
      { title: 'Последние 5 заказов (дата и сумма)', sql: 'SELECT order_date, total FROM orders ORDER BY order_date DESC LIMIT 5;' }
    ],
    l2: [
      { title: 'Какие бывают сегменты клиентов?', sql: 'SELECT DISTINCT segment FROM customers ORDER BY segment;' },
      { title: 'Цена в тысячах (вычисляемый столбец)', sql: 'SELECT name, price, ROUND(price / 1000, 1) AS price_thousands\nFROM products\nORDER BY price DESC\nLIMIT 5;' }
    ],
    l3: [
      { title: 'Товары из диапазона цен (BETWEEN)', sql: 'SELECT name, price FROM products WHERE price BETWEEN 2000 AND 6000 ORDER BY price;' },
      { title: 'Поиск по подстроке (LIKE с OR)', sql: "SELECT name FROM products WHERE name LIKE '%робот%' OR name LIKE '%Клавиатура%';" }
    ],
    l4: [
      { title: 'Средний чек по статусам', sql: "SELECT status, COUNT(*) AS cnt, ROUND(AVG(total), 2) AS avg_total\nFROM orders\nGROUP BY status\nORDER BY cnt DESC;" },
      { title: 'Компания в одном числе', sql: 'SELECT COUNT(*) AS employees, ROUND(AVG(salary), 0) AS avg_salary, MIN(salary) AS min_sal, MAX(salary) AS max_sal\nFROM employees;' }
    ],
    l5: [
      { title: 'Штат по отделам (LEFT + GROUP BY)', sql: 'SELECT d.name AS department, COUNT(e.id) AS staff\nFROM departments d\nLEFT JOIN employees e ON e.department_id = d.id\nGROUP BY d.id\nORDER BY staff DESC;' },
      { title: 'Три таблицы сразу: заказ → позиция → товар', sql: 'SELECT o.id AS order_id, p.name, oi.quantity, oi.unit_price\nFROM order_items oi\nJOIN orders o ON o.id = oi.order_id\nJOIN products p ON p.id = oi.product_id\nLIMIT 8;' }
    ],
    l6: [
      { title: 'Самый дорогой товар (подзапрос в WHERE)', sql: 'SELECT name, price FROM products WHERE price = (SELECT MAX(price) FROM products);' },
      { title: 'CTE: максимум по категориям', sql: 'WITH cat_max AS (\n  SELECT category, MAX(price) AS max_price\n  FROM products\n  GROUP BY category\n)\nSELECT * FROM cat_max ORDER BY max_price DESC;' }
    ],
    l7: [
      { title: 'Три уровня товара в каждой категории', sql: "SELECT category,\n       CASE WHEN price >= 10000 THEN 'премиум' ELSE 'базовый' END AS tier,\n       COUNT(*) AS cnt\nFROM products\nGROUP BY category, tier\nORDER BY category;" },
      { title: 'Условный агрегат: крупные заказы по статусам', sql: "SELECT status,\n       SUM(CASE WHEN total > 30000 THEN 1 ELSE 0 END) AS big_orders,\n       COUNT(*) AS total\nFROM orders\nGROUP BY status;" }
    ],
    l8: [
      { title: 'Общий рейтинг по зарплате (ROW_NUMBER)', sql: 'SELECT name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) AS overall_rnk\nFROM employees;' },
      { title: 'Накопительный итог по всей таблице заказов', sql: 'SELECT id, order_date, total,\n       SUM(total) OVER (ORDER BY order_date, id) AS running_total\nFROM orders\nLIMIT 10;' }
    ],
    l9: [
      { title: 'Заказы по годам', sql: "SELECT strftime('%Y', order_date) AS yr, COUNT(*) AS cnt\nFROM orders\nGROUP BY yr\nORDER BY yr;" },
      { title: 'Дата в формате ДД.ММ.ГГГГ', sql: "SELECT id, strftime('%d.%m.%Y', order_date) AS ru_date, total\nFROM orders\nLIMIT 5;" }
    ],
    l10: [
      { title: 'Сколько событий каждого типа', sql: 'SELECT event_type, COUNT(*) AS events FROM user_events GROUP BY event_type;' },
      { title: 'Доля доставленных заказов, %', sql: "SELECT ROUND(100.0 * SUM(CASE WHEN status = 'доставлен' THEN 1 ELSE 0 END) / COUNT(*), 1) AS delivered_pct\nFROM orders;" }
    ]
  };

  Object.keys(EXTRA).forEach(function (id) {
    var L = (typeof LESSONS !== 'undefined' ? LESSONS : []).find(function (x) { return x.id === id; });
    if (L && L.examples) {
      EXTRA[id].forEach(function (ex) { L.examples.push(ex); });
    }
  });
})();
