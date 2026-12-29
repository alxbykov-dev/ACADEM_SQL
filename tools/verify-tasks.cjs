/* Верификатор: загружает sql.js в Node, сеет учебные БД и проверяет
   инварианты данных, структуру уроков, примеры и эталонные решения.
   Любая ошибка фиксируется в отчёте и приводит к ненулевому exit code. */
const path = require('path');
const fs = require('fs');
const initSqlJs = require('sql.js');

// Подгрузка модулей учебника (они пишут в глобальные var LESSONS / seedDatabase)
global.module = undefined; // не даём db.js уйти в module.exports-ветку
const dbSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'db.js'), 'utf8');
eval(dbSrc); // определяет DB_SCHEMA, seedDatabase, seedDatabaseStroy, buildSeed

const aSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'lessons-a.js'), 'utf8');
eval(aSrc);
const bSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'lessons-b.js'), 'utf8');
eval(bSrc);
// examples-extra дёргает LESSONS.find — он уже определён глобально
const exSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'examples-extra.js'), 'utf8');
eval(exSrc);
// Загружаем материалы и новый блок уроков в том же порядке, что и в index.html.
const resourcesSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'resources.js'), 'utf8');
eval(resourcesSrc);
const cSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'lessons-c.js'), 'utf8');
eval(cSrc);
const dSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'lessons-d.js'), 'utf8');
eval(dSrc);

initSqlJs().then(SQL => {
  const db = new SQL.Database();
  seedDatabase(db);
  const stroyDb = new SQL.Database();
  seedDatabaseStroy(stroyDb);

  let failures = 0;
  const checks = [];

  function ensure(condition, message) {
    if (!condition) throw new Error(message);
  }

  function check(name, fn) {
    try {
      const detail = fn();
      checks.push(`[OK]   ${name}${detail ? ` -> ${detail}` : ''}`);
    } catch (e) {
      failures++;
      checks.push(`[FAIL] ${name} -> ${e.message}`);
    }
  }

  function rows(sql) {
    const result = db.exec(sql);
    return result.length ? result[0].values : [];
  }

  function scalar(sql) {
    const result = rows(sql);
    ensure(result.length && result[0].length, `пустой результат: ${sql}`);
    return result[0][0];
  }

  // --- инварианты учебной базы «Академия» ---
  const expectedCounts = {
    departments: 5,
    employees: 15,
    customers: 20,
    products: 15,
    orders: 70,
    order_items: 188,
    user_events: 85
  };
  Object.entries(expectedCounts).forEach(([table, expected]) => {
    check(`data ${table} count`, () => {
      const actual = scalar(`SELECT COUNT(*) FROM ${table}`);
      ensure(actual === expected, `expected ${expected}, got ${actual}`);
      return String(actual);
    });
  });

  check('data order totals', () => {
    const bad = rows(`
      SELECT o.id
      FROM orders o
      LEFT JOIN order_items i ON i.order_id = o.id
      GROUP BY o.id, o.total
      HAVING o.total IS NULL
          OR SUM(i.quantity * i.unit_price) IS NULL
          OR ABS(o.total - SUM(i.quantity * i.unit_price)) > 0.01
    `);
    ensure(bad.length === 0, `${bad.length} заказов с несовпадающей суммой: ${bad.map(r => r[0]).join(', ')}`);
    return `${scalar('SELECT COUNT(*) FROM orders')} заказов`;
  });

  check('data orders without customer', () => {
    const actual = scalar(`
      SELECT COUNT(*)
      FROM orders o
      LEFT JOIN customers c ON c.id = o.customer_id
      WHERE c.id IS NULL
    `);
    ensure(actual === 0, `found ${actual}`);
    return '0';
  });

  check('data min order_date', () => {
    const actual = scalar('SELECT MIN(order_date) FROM orders');
    ensure(actual === '2026-01-04', `expected 2026-01-04, got ${actual}`);
    return actual;
  });

  check('data max order_date', () => {
    const actual = scalar('SELECT MAX(order_date) FROM orders');
    ensure(actual === '2026-12-21', `expected 2026-12-21, got ${actual}`);
    return actual;
  });

  // --- структура всех учебных уроков, включая l11 ---
  // Служебные разделы (cheat, interview, stats, resources, portfolio) не являются уроками.
  const regularLessons = LESSONS.filter(L => !L.type);
  regularLessons.forEach(L => {
    check(`${L.id} quiz structure`, () => {
      ensure(Array.isArray(L.quiz), 'quiz must be an array');
      L.quiz.forEach((q, qi) => {
        ensure(q && Array.isArray(q.options) && q.options.length === 4,
          `question ${qi + 1}: expected 4 options`);
        ensure(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3,
          `question ${qi + 1}: answer must be in 0..3`);
        ensure(typeof q.explain === 'string' && q.explain.trim().length > 0,
          `question ${qi + 1}: explain must not be empty`);
      });
      return `${L.quiz.length} questions`;
    });

    check(`${L.id} task fields`, () => {
      ensure(L.task && typeof L.task === 'object', 'task is missing');
      const tasks = [L.task].concat(L.extraTasks || []);
      tasks.forEach((task, taskIndex) => {
        ensure(task && typeof task === 'object', `task ${taskIndex + 1} is missing`);
        ['intro', 'starter', 'solution', 'hint'].forEach(field => {
          ensure(typeof task[field] === 'string' && task[field].trim().length > 0,
            `task ${taskIndex + 1}: ${field} is missing or empty`);
        });
      });
      return `${tasks.length} task(s): intro, starter, solution, hint`;
    });
  });

  check('new lessons ids and numbering', () => {
    const expected = [
      ['l11set', 12], ['l12dml', 13], ['l13erd', 14], ['l14view', 15], ['l15func', 16],
      ['l16cte', 17], ['l17json', 18], ['l18perf', 19], ['l19project', 20]
    ];
    expected.forEach(([id, num]) => {
      const lesson = LESSONS.find(L => L.id === id);
      ensure(lesson, `lesson ${id} is missing`);
      ensure(lesson.num === num, `${id}: expected num ${num}, got ${lesson.num}`);
      ensure(!lesson.type, `${id} must be a regular lesson`);
    });
    return expected.map(([id, num]) => `${id}=${num}`).join(', ');
  });

  check('new material pages', () => {
    [
      ['program', 'program'], ['coursemap', 'map'], ['sysanalyst', 'program'], ['sqlproject', 'program']
    ].forEach(([id, type]) => {
      const lesson = LESSONS.find(L => L.id === id);
      ensure(lesson, `material ${id} is missing`);
      ensure(lesson.type === type, `${id}: wrong material type`);
      ensure(typeof lesson.theory === 'string' && lesson.theory.trim().length > 0,
        `${id}: theory is empty`);
      ensure(Array.isArray(lesson.quiz), `${id}: quiz must be an array`);
      if (id === 'coursemap') {
        ensure(lesson.num === '★', 'coursemap: expected num ★');
        ensure(lesson.subtitle === 'Как темы разложены по урокам портала',
          'coursemap: wrong subtitle');
        ensure(LESSONS.filter(L => L.id === 'coursemap').length === 1,
          'coursemap: duplicate material id');
      }
      if (id === 'sysanalyst') {
        ensure(lesson.num === '★', 'sysanalyst: expected num ★');
        ensure(!lesson.task, 'sysanalyst: reference page must not have a task');
        ensure(lesson.quiz.length === 5, 'sysanalyst: expected five quiz questions');
        lesson.quiz.forEach((q, qi) => {
          ensure(q && Array.isArray(q.options) && q.options.length === 4,
            `sysanalyst quiz ${qi + 1}: expected four options`);
          ensure(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3,
            `sysanalyst quiz ${qi + 1}: answer must be in 0..3`);
          ensure(typeof q.explain === 'string' && q.explain.trim().length > 0,
            `sysanalyst quiz ${qi + 1}: explain must not be empty`);
        });
      }
      if (id === 'sqlproject') {
        ensure(lesson.num === '▣', 'sqlproject: expected num ▣');
        ensure(!lesson.task, 'sqlproject: reference page must not have a task');
        ensure(lesson.quiz.length === 4, 'sqlproject: expected four quiz questions');
        lesson.quiz.forEach((q, qi) => {
          ensure(q && Array.isArray(q.options) && q.options.length === 4,
            `sqlproject quiz ${qi + 1}: expected four options`);
          ensure(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3,
            `sqlproject quiz ${qi + 1}: answer must be in 0..3`);
          ensure(typeof q.explain === 'string' && q.explain.trim().length > 0,
            `sqlproject quiz ${qi + 1}: explain must not be empty`);
        });
      }
    });
    return 'program, coursemap, sysanalyst, sqlproject';
  });

  // --- запуск примеров и эталонов на нужной базе урока ---
  LESSONS.forEach(L => {
    const lessonDb = L.database === 'stroy' ? stroyDb : db;
    (L.examples || []).forEach((ex, i) => {
      check(`${L.id} пример ${i + 1}: ${ex.title}`, () => {
        const r = lessonDb.exec(ex.sql);
        const count = r.length ? r[0].values.length : 0;
        return `${count} строк`;
      });
    });
    if (L.task) {
      check(`${L.id} задание`, () => {
        const r = lessonDb.exec(L.task.solution);
        const count = r.length ? r[0].values.length : 0;
        ensure(r.length && count > 0, 'reference solution returned no rows');
        return `${count} строк`;
      });
    }
    (L.extraTasks || []).forEach((task, taskIndex) => {
      check(`${L.id} дополнительное задание ${taskIndex + 1}`, () => {
        const r = lessonDb.exec(task.solution);
        const count = r.length ? r[0].values.length : 0;
        ensure(r.length && count > 0, 'reference solution returned no rows');
        return `${count} строк`;
      });
    });
  });

  console.log(checks.join('\n'));
  console.log(`\nИтого: ${checks.length - failures}/${checks.length} проверок пройдено.`);
  db.close();
  stroyDb.close();
  process.exit(failures ? 1 : 0);
}).catch(e => {
  console.error('Не удалось запустить sql.js:', e);
  process.exit(2);
});
