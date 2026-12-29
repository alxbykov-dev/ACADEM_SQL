/* ACADEM_SQL — две учебные базы данных:
   «Академия» (интернет-магазин + компания) и «Стройка» (план/факт и оплаты).
   Работает и в браузере (sql.js), и в Node (tools/verify-tasks.cjs). */

var DB_SCHEMA = `
CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  budget INTEGER
);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  department_id INTEGER REFERENCES departments(id),
  hire_date TEXT,
  salary INTEGER,
  manager_id INTEGER
);

CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  segment TEXT,
  signup_date TEXT
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT,
  price REAL
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  order_date TEXT,
  status TEXT,
  total REAL
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER,
  unit_price REAL
);

CREATE TABLE user_events (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  event_date TEXT,
  event_type TEXT
);
`;

/* Вторая учебная база: строительные объекты, работы и платежи.
   ID объектов фиксированы: 1 — ЖК «Север», 2 — посёлок «Сосновый»
   (у него нет платежей), 3 — БЦ «Меридиан». */
var DB_SCHEMA_STROY = `
CREATE TABLE objects (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT
);

CREATE TABLE works (
  id INTEGER PRIMARY KEY,
  object_id INTEGER NOT NULL REFERENCES objects(id),
  work_type TEXT NOT NULL,
  plan_qty REAL NOT NULL,
  fact_qty REAL NOT NULL,
  unit TEXT,
  fact_amount REAL,
  due_date TEXT,
  done_date TEXT,
  contractor TEXT
);

CREATE TABLE payments (
  id INTEGER PRIMARY KEY,
  object_id INTEGER NOT NULL REFERENCES objects(id),
  pay_date TEXT,
  amount REAL NOT NULL
);
`;

/* Фиксированный сид 20261225. Данные встроены в файл: внешние SQL/Markdown
   файлы для работы учебника не нужны. Суммы факта по подрядчикам:
   Бригада ГКЛ = 1300, Отделка = 1200, Фасад = 900.
   Факт по объектам: Север = 1500, Сосновый = 900, Меридиан = 1000.
   Платежи: Север = 774 (51,6%), Меридиан = 734 (73,4%), Сосновый = 0. */
var STROY_SEED = 20261225;
var SEED_STROY_OBJECTS = [
  [1, 'ЖК «Север»',       'Москва'],
  [2, 'посёлок «Сосновый»', 'Подмосковье'],
  [3, 'БЦ «Меридиан»',    'Санкт-Петербург']
];

var SEED_STROY_WORKS = [
  /* id, object_id, work_type, plan_qty, fact_qty, unit, fact_amount,
     due_date, done_date, contractor */
  [1, 1, 'Гипсокартон',       100, 100, 'м²', 700, '2026-11-15', '2026-11-10', 'Бригада ГКЛ'],
  [2, 1, 'Покраска',          200, 150, 'м²', 500, '2026-11-20', null,         'Отделка'],
  [3, 1, 'Фасадные работы',    50,  40, 'м²', 300, '2026-12-01', null,         'Фасад'],
  [4, 2, 'Кладка',             80,  80, 'м³', 300, '2026-10-30', '2026-11-05', 'Бригада ГКЛ'],
  [5, 2, 'Отделка интерьера', 120,  90, 'м²', 300, '2026-12-10', null,         'Отделка'],
  [6, 2, 'Наружная отделка',   60,  60, 'м²', 300, '2026-12-15', '2026-12-20', 'Фасад'],
  [7, 3, 'Гипсокартон',       150, 150, 'м²', 300, '2026-11-01', '2026-10-28', 'Бригада ГКЛ'],
  [8, 3, 'Отделка',           100, 100, 'м²', 400, '2026-12-05', '2026-12-01', 'Отделка'],
  [9, 3, 'Фасад',              70,  70, 'м²', 300, '2026-12-20', '2026-12-18', 'Фасад']
];

var SEED_STROY_PAYMENTS = [
  /* id, object_id, pay_date, amount */
  [1, 1, '2026-11-05', 400],
  [2, 1, '2026-11-25', 374],
  [3, 3, '2026-11-10', 400],
  [4, 3, '2026-12-01', 334]
];

/* --- детерминированный ГПСЧ (mulberry32), чтобы данные были одинаковыми везде --- */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pad2(n) { return n < 10 ? '0' + n : '' + n; }

/* --- статические справочники --- */
var SEED_DEPARTMENTS = [
  [1, 'Аналитика', 4500000],
  [2, 'Продажи', 6200000],
  [3, 'Маркетинг', 3800000],
  [4, 'Разработка', 9100000],
  [5, 'Логистика', 2700000]
];

var SEED_EMPLOYEES = [
  [1,  'Иванов Алексей',    1, '2021-03-15', 210000, null],
  [2,  'Петрова Мария',     2, '2020-07-01', 200000, null],
  [3,  'Сидоров Дмитрий',   1, '2023-01-10', 160000, 1],
  [4,  'Козлова Анна',      1, '2024-05-20', 130000, 1],
  [5,  'Новиков Павел',     3, '2022-11-02', 175000, null],
  [6,  'Волкова Елена',     3, '2025-02-14', 115000, 5],
  [7,  'Соколов Игорь',     4, '2019-09-09', 260000, null],
  [8,  'Морозова Ольга',    4, '2023-06-01', 190000, 7],
  [9,  'Волков Сергей',     4, '2024-08-19', 170000, 7],
  [10, 'Лебедева Наталья',  5, '2022-04-04', 145000, null],
  [11, 'Кузнецов Артём',    5, '2025-10-01',  98000, 10],
  [12, 'Никитина Дарья',    2, '2024-03-12', 135000, 2],
  [13, 'Орлов Максим',      2, '2026-01-15',  90000, 2],
  [14, 'Фёдорова Вера',     1, '2026-02-02', 105000, 1],
  [15, 'Зайцев Кирилл',     3, '2023-12-05', 155000, 5]
];

var SEED_CUSTOMERS = [
  [1,  'Алексей Смирнов',      'Москва',           'Розница', '2025-01-12'],
  [2,  'ООО «ТехноСервис»',    'Москва',           'Опт',     '2024-11-03'],
  [3,  'Мария Иванова',        'Санкт-Петербург',  'Розница', '2025-03-20'],
  [4,  'ИП Кузнецов',          'Казань',           'Опт',     '2024-06-15'],
  [5,  'Дмитрий Орлов',        'Екатеринбург',     'Розница', '2025-07-08'],
  [6,  'ООО «СтройМир»',       'Новосибирск',      'Опт',     '2025-02-27'],
  [7,  'Ольга Волкова',        'Краснодар',        'Розница', '2026-01-05'],
  [8,  'Павел Соколов',        'Воронеж',          'Розница', '2025-05-19'],
  [9,  'ООО «АгроПродукт»',    'Самара',           'Опт',     '2024-09-10'],
  [10, 'Елена Морозова',       'Москва',           'Розница', '2025-11-22'],
  [11, 'ООО «Логистик+»',      'Санкт-Петербург',  'Опт',     '2025-04-14'],
  [12, 'Артём Лебедев',        'Казань',           'Розница', '2026-02-01'],
  [13, 'Наталья Кузнецова',    'Москва',           'Розница', '2025-08-30'],
  [14, 'ООО «Медтех»',         'Екатеринбург',     'Опт',     '2024-12-12'],
  [15, 'Сергей Новиков',       'Новосибирск',      'Розница', '2025-06-25'],
  [16, 'Ирина Павлова',        'Краснодар',        'Розница', '2026-03-10'],
  [17, 'ООО «СтройМир-Юг»',    'Ростов-на-Дону',   'Опт',     '2025-09-05'],
  [18, 'Максим Фёдоров',       'Воронеж',          'Розница', '2026-04-18'],
  [19, 'Кирилл Зайцев',        'Самара',           'Розница', '2026-06-02'],
  [20, 'ООО «ЭкоФуд»',         'Москва',           'Опт',     '2026-05-15']
];

var SEED_PRODUCTS = [
  [1,  'Ноутбук Lenovo IdeaPad 3',        'Электроника', 74990],
  [2,  'Мышка беспроводная Logitech',     'Электроника',  2490],
  [3,  'Клавиатура механическая',         'Электроника',  5990],
  [4,  'Наушники Sony WH-1000XM5',       'Электроника', 29990],
  [5,  'Монитор Samsung 27"',             'Электроника', 21990],
  [6,  'Футболка хлопковая',             'Одежда',       1490],
  [7,  'Куртка демисезонная',            'Одежда',       6990],
  [8,  'Джинсы классические',            'Одежда',       4590],
  [9,  'Кроссовки беговые',              'Спорт',        8990],
  [10, 'Коврик для йоги',                'Спорт',        2190],
  [11, 'Гантели 2×8 кг',                 'Спорт',        5490],
  [12, 'Чайник электрический 1.7 л',     'Дом',          3290],
  [13, 'Пылесос робот',                  'Дом',         18990],
  [14, 'Книга «SQL для аналитика»',      'Книги',        1890],
  [15, 'Книга «Аналитика для продукта»', 'Книги',        2290]
];

/* --- генерация заказов, позиций и событий сайта --- */
function buildSeed() {
  var rand = mulberry32(20261225);
  var tables = [];
  var statusWeights = function (r) {
    if (r < 0.68) return 'доставлен';
    if (r < 0.85) return 'оплачен';
    if (r < 0.95) return 'новый';
    return 'отменён';
  };

  var orders = [];
  var items = [];
  var itemId = 1;
  for (var i = 1; i <= 70; i++) {
    var month = 1 + Math.floor(rand() * 12);
    var day = 1 + Math.floor(rand() * 27);
    var date = '2026-' + pad2(month) + '-' + pad2(day);
    var cust = 1 + Math.floor(rand() * 18);           /* клиенты 19, 20 — без заказов (для антиджойна) */
    var status = statusWeights(rand());
    var nItems = 1 + Math.floor(rand() * 4);
    var chosen = {};
    var total = 0;
    var orderRows = [];
    for (var k = 0; k < nItems; k++) {
      var pid;
      do { pid = 1 + Math.floor(rand() * 15); } while (chosen[pid]);
      chosen[pid] = true;
      var qty = 1 + Math.floor(rand() * 3);
      var price = SEED_PRODUCTS[pid - 1][3];
      total += qty * price;
      orderRows.push([itemId++, i, pid, qty, price]);
    }
    orders.push([i, cust, date, status, Math.round(total * 100) / 100]);
    items = items.concat(orderRows);
  }

  /* события сайта: воронка view → cart → checkout → purchase */
  var events = [];
  var evId = 1;
  for (var u = 1; u <= 30; u++) {
    var views = u <= 10 ? 2 : 1;
    var evDay = 1 + Math.floor(rand() * 24);
    var evDate = '2026-12-' + pad2(evDay);
    for (var v = 0; v < views; v++) events.push([evId++, u, evDate, 'view']);
    if (u <= 22) events.push([evId++, u, evDate, 'cart']);
    if (u <= 14) events.push([evId++, u, evDate, 'checkout']);
    if (u <= 9)  events.push([evId++, u, evDate, 'purchase']);
  }

  tables.push({ name: 'departments', cols: ['id', 'name', 'budget'], rows: SEED_DEPARTMENTS });
  tables.push({ name: 'employees', cols: ['id', 'name', 'department_id', 'hire_date', 'salary', 'manager_id'], rows: SEED_EMPLOYEES });
  tables.push({ name: 'customers', cols: ['id', 'name', 'city', 'segment', 'signup_date'], rows: SEED_CUSTOMERS });
  tables.push({ name: 'products', cols: ['id', 'name', 'category', 'price'], rows: SEED_PRODUCTS });
  tables.push({ name: 'orders', cols: ['id', 'customer_id', 'order_date', 'status', 'total'], rows: orders });
  tables.push({ name: 'order_items', cols: ['id', 'order_id', 'product_id', 'quantity', 'unit_price'], rows: items });
  tables.push({ name: 'user_events', cols: ['id', 'user_id', 'event_date', 'event_type'], rows: events });
  return tables;
}

function insertSeedTables(db, tables) {
  for (var t = 0; t < tables.length; t++) {
    var spec = tables[t];
    var placeholders = spec.cols.map(function () { return '?'; }).join(',');
    var stmt = db.prepare('INSERT INTO ' + spec.name + ' (' + spec.cols.join(',') + ') VALUES (' + placeholders + ')');
    for (var r = 0; r < spec.rows.length; r++) stmt.run(spec.rows[r]);
    stmt.free();
  }
}

function seedDatabaseStroy(db) {
  db.exec(DB_SCHEMA_STROY);
  insertSeedTables(db, [
    { name: 'objects', cols: ['id', 'name', 'city'], rows: SEED_STROY_OBJECTS },
    { name: 'works', cols: ['id', 'object_id', 'work_type', 'plan_qty', 'fact_qty', 'unit', 'fact_amount', 'due_date', 'done_date', 'contractor'], rows: SEED_STROY_WORKS },
    { name: 'payments', cols: ['id', 'object_id', 'pay_date', 'amount'], rows: SEED_STROY_PAYMENTS }
  ]);
}

function seedDatabase(db, database) {
  if (database === 'stroy' || database === 'стройка') {
    seedDatabaseStroy(db);
    return;
  }
  db.exec(DB_SCHEMA);
  insertSeedTables(db, buildSeed());
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DB_SCHEMA: DB_SCHEMA,
    DB_SCHEMA_STROY: DB_SCHEMA_STROY,
    STROY_SEED: STROY_SEED,
    seedDatabase: seedDatabase,
    seedDatabaseStroy: seedDatabaseStroy,
    buildSeed: buildSeed
  };
}
