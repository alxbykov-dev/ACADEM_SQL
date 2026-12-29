/* ACADEM_SQL — движок интерактивного учебника (единый файл) */
(function () {
  'use strict';

  var LS_KEY = 'academ_sql_progress_v1';
  var GAME_LS_KEY = 'academ_sql_game_v1';
  var SQL_NS = null;
  var DB = null;
  var state = {
    page: 'lesson', lessonId: null, activeDatabase: 'academy',
    drafts: {}, taskResult: {}, hintShown: {}, solutionShown: {},
    exam: null, express: null,
    game: loadGameState(), gameView: 'hub', battle: null,
    challengeDrafts: {}, selectedBug: null, selectedMission: null,
    progress: loadProgress()
  };
  var examTimer = null;
  var gameBattleTimer = null;
  var EXAM_DURATION = 45 * 60;
  var EXAM_TOTAL = 10;
  var DAY_MS = 24 * 60 * 60 * 1000;

  /* ---------- язык интерфейса RU/EN ---------- */
  var LANG_LS_KEY = 'academ_sql_lang_v1';
  function loadLang() {
    try { return localStorage.getItem(LANG_LS_KEY) === 'en' ? 'en' : 'ru'; } catch (e) { return 'ru'; }
  }
  var LANG = loadLang();
  var EN_STRINGS = {
    '📈 Статистика': '📈 Statistics', '📚 Уроки': '📚 Lessons', '🎮 ИГРА': '🎮 GAME',
    '🧰 Материалы': '🧰 Materials', 'Прогресс': 'Progress', 'Экзамен': 'Exam',
    'Экспресс-тест': 'Express test', 'Песочница': 'Sandbox',
    '⬇ Сохранить прогресс': '⬇ Save progress', '⬆ Загрузить прогресс': '⬆ Load progress',
    '↺ Сбросить прогресс': '↺ Reset progress', 'Создатель портала:': 'Created by:',
    'SQL-экспедиция': 'SQL expedition', 'SQL-битва с комбо': 'SQL battle with combos',
    'Баг-охота': 'Bug hunt', 'Ежедневные челленджи': 'Daily challenges',
    'Песочница-миссии': 'Sandbox missions',
    '💻 Примеры — запусти и посмотри результат': '💻 Examples — run them and see the result',
    '▶ Запустить': '▶ Run', '🖨 Печать / PDF': '🖨 Print / PDF',
    '🧠 Проверь себя': '🧠 Check yourself', '🎯 Задание с проверкой': '🎯 Graded task',
    'Напиши SQL-запрос здесь...': 'Write your SQL query here...',
    '✔ Проверить': '✔ Check', '💡 Подсказка': '💡 Hint', '👀 Решение': '👀 Solution',
    'Эталонное решение:': 'Reference solution:', '✅ Верно! ': '✅ Correct! ',
    'Звёзды': 'Stars', 'Уровень': 'Level', 'Значки': 'Badges', '← Все режимы': '← All modes',
    'Мой прогресс': 'My progress', 'Сводка по урокам, заданиям и квизам': 'Summary across lessons, tasks and quizzes',
    '📊 Сводка': '📊 Summary', 'Уроков пройдено': 'Lessons completed', 'Заданий решено': 'Tasks solved',
    'Квиз': 'Quizzes', '⏱ Анализатор темпа': '⏱ Pace analyzer', 'Планируемая нагрузка': 'Planned workload',
    'ч/день': 'h/day', 'Рассчитать': 'Calculate', '📚 Прогресс по урокам': '📚 Progress by lesson',
    'Пройти заново': 'Retry', '❌ Мои ошибки': '❌ My mistakes',
    'Свободный запрос к учебной базе — дергай за любой столбец': 'Free-form queries against the learning database — try any column',
    '▶ Выполнить': '▶ Run', '♻ Сбросить базу': '♻ Reset database',
    'Академия': 'Academy', 'Стройка': 'Construction',
    '🎮 Игровой центр': '🎮 Game center', 'Пять режимов для практики SQL': 'Five practice modes for SQL',
    '🗺️ SQL-экспедиция': '🗺️ SQL expedition', 'Карта уроков, XP и звёзды': 'Lesson map, XP and stars',
    '⚔️ SQL-битва с комбо': '⚔️ SQL battle with combos', 'Таймер, серии и локальный рейтинг': 'Timer, streaks and a local leaderboard',
    '🐞 Баг-охота': '🐞 Bug hunt', 'Найдите и исправьте ошибки в SQL': 'Find and fix SQL errors',
    '📅 Ежедневные челленджи': '📅 Daily challenges', 'Одна задача каждый день': 'One task every day',
    '🧭 Песочница-миссии': '🧭 Sandbox missions', 'Цели на базе «Академия»': 'Goals on the Academy database',
    'Правила': 'Rules', 'Начать': 'Start'
  };
  var EN_TITLES = {
    l1: ['Getting started with SQL', 'What a database and SQL are, and how to read your first query'],
    l2: ['SELECT, aliases, DISTINCT, ORDER BY', 'Building the result: columns, computed values, sorting, uniqueness'],
    l3: ['WHERE: filtering rows', 'Comparisons, AND/OR, IN, LIKE, BETWEEN, NULL'],
    l4: ['Aggregates, GROUP BY and HAVING', 'Sums, averages and counts by group'],
    l5: ['JOIN: joining tables', 'INNER, LEFT, self-join — combining data from several tables'],
    l6: ['Subqueries and CTEs', 'WITH — named intermediate results, nested queries'],
    l7: ['CASE: conditional logic', 'Categorization, conditional aggregates, customer segmentation'],
    l8: ['Window functions', 'ROW_NUMBER, RANK, LAG, running total — an analyst must-have'],
    l9: ['Dates and text in SQL', 'Periods, grouping by month, string functions'],
    l10: ['Practice: metrics and funnels', 'Putting it together: funnel, anti-join, conversion, analyst checklist'],
    l11: ['SQL on a construction site: plan vs actual and payments', 'Construction work, schedule lag and share of paid amounts'],
    cheat: ['SQL cheat sheet', 'Execution order, syntax, quick reference'],
    interview: ['Interview prep', 'Typical junior analyst questions + preparation checklist'],
    stats: ['My progress', 'Summary across lessons, tasks and quizzes'],
    resources: ['Useful resources', 'Cheat sheets, tests, certificates and learning platforms'],
    portfolio: ['Portfolio and case study', 'How to make a project public and present it at an interview'],
    program: ['Systems analyst: programme map', 'Reference for the Systems Analyst programme and how it maps to ACADEM_SQL'],
    analyst: ['Analyst and product', 'Product context and requirements'],
    l11set: ['UNION, UNION ALL, INTERSECT, EXCEPT', 'Combining query results and comparing sets'],
    l12dml: ['DDL and DML: CREATE, INSERT, UPDATE, DELETE', 'How tables are created and data changed; why UPDATE without WHERE is dangerous'],
    l13erd: ['Database design: keys, relations, ER model, normalization', 'How data is structured into tables and why it matters to an analyst'],
    l14view: ['VIEWs and indexes: faster, simpler queries', 'Saved queries and why databases need indexes'],
    l15func: ['Numbers, strings, CAST and LIMIT/OFFSET', 'Handy functions for reports and pagination'],
    sysanalyst: ['Systems analyst and product', 'What a data analyst can take from the Systems Analyst programme'],
    coursemap: ['Course map', 'How topics are mapped to lessons in this course'],
    l16cte: ['CTEs, recursion and catalogs', 'Step-by-step queries, sequences, hierarchies and database metadata'],
    l17json: ['JSON and arrays', 'JSON1 in SQLite, JSON/JSONB and ARRAY in PostgreSQL'],
    l18perf: ['MATERIALIZED VIEW and query plans', 'Report snapshots, indexes and EXPLAIN differences between PostgreSQL and SQLite'],
    l19project: ['Final project: database deployment and analysis', 'Four verifiable reports and data quality checks'],
    sqlproject: ['SQL and the final project', 'PostgreSQL/DBeaver and the final project plan']
  };
  function tr(s) { return LANG === 'en' ? (EN_STRINGS[s] || s) : s; }
  function locText(en, ru) { return LANG === 'en' ? en : ru; }
  function lessonTitle(L) { var e = EN_TITLES[L && L.id]; return LANG === 'en' && e ? e[0] : L.title; }
  function lessonSubtitle(L) { var e = EN_TITLES[L && L.id]; return LANG === 'en' && e ? e[1] : (L.subtitle || ''); }

  /* ---------- локализованный контент уроков (EN_CONTENT из i18n-en.js) ---------- */
  function enPart(kind, id) {
    if (LANG !== 'en' || typeof EN_CONTENT === 'undefined' || !EN_CONTENT) return null;
    return (EN_CONTENT[kind] && EN_CONTENT[kind][id]) || null;
  }
  function locTheory(L) { var e = enPart('theory', L.id); return e != null ? e : L.theory; }
  function exampleTitle(L, i, ex) { var a = enPart('examples', L.id); return a && a[i] != null ? a[i] : ex.title; }
  function locTaskEntry(L, idx) { var a = enPart('tasks', L.id); return a && a[idx] ? a[idx] : null; }
  function locTaskTitle(L, idx, task) { var e = locTaskEntry(L, idx); return e && e.title != null ? e.title : (task.title || ''); }
  function locTaskIntro(L, idx, task) { var e = locTaskEntry(L, idx); return e && e.intro != null ? e.intro : task.intro; }
  function locTaskHint(L, idx, task) { var e = locTaskEntry(L, idx); return e && e.hint != null ? e.hint : task.hint; }
  function locTaskStarter(L, idx, task) { var e = locTaskEntry(L, idx); return e && e.starter != null ? e.starter : (task.starter || ''); }
  function locQuiz(L, qi, q) {
    var a = enPart('quiz', L && L.id); var e = a && a[qi] ? a[qi] : null;
    return {
      q: e && e.q != null ? e.q : q.q,
      options: e && e.options ? e.options : q.options,
      explain: e && e.explain != null ? e.explain : (q.explain || '')
    };
  }
  function locGameField(type, item, field, fallback) {
    if (LANG !== 'en' || typeof EN_CONTENT === 'undefined' || !EN_CONTENT || !EN_CONTENT.game) return fallback;
    var e = null;
    if (type === 'bug' || type === 'mission') { var m = EN_CONTENT.game[type + 's']; e = m && m[item.id]; }
    else if (type === 'daily') {
      var idx = -1;
      for (var i = 0; i < GAME_DAILY.length; i++) if (GAME_DAILY[i].title === item.title) { idx = i; break; }
      e = idx >= 0 ? EN_CONTENT.game.daily[idx] : null;
    }
    return e && e[field] != null ? e[field] : fallback;
  }
  function applyStaticLanguage() {
    document.documentElement.lang = LANG;
    document.title = locText('ACADEM_SQL — Interactive SQL tutorial for junior analysts', 'ACADEM_SQL — интерактивный учебник SQL для junior-аналитика');
    var tt = document.getElementById('topbar-title');
    if (tt) tt.textContent = locText('Interactive SQL tutorial · from scratch to junior analyst · interview prep', 'Интерактивный учебник SQL · с нуля до junior-аналитика · подготовка к собеседованию');
    var nt = document.getElementById('nav-toggle');
    if (nt) {
      nt.textContent = locText('☰ Lessons', '☰ Уроки');
      nt.setAttribute('aria-label', locText('Lessons menu', 'Меню уроков'));
    }
    var ld = document.getElementById('loading');
    if (ld && !ld.classList.contains('hidden')) ld.textContent = locText('⏳ Loading the learning database…', '⏳ Загрузка учебной базы данных…');
    ['ru', 'en'].forEach(function (code) {
      var b = document.getElementById('lang-' + code);
      if (b) {
        var on = LANG === code;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
  }
  function setLanguage(code) {
    LANG = code === 'en' ? 'en' : 'ru';
    try { localStorage.setItem(LANG_LS_KEY, LANG); } catch (e) {}
    applyStaticLanguage();
    renderSidebar();
    route();
  }

  function normalizeDatabase(name) {
    return name === 'stroy' || name === 'стройка' ? 'stroy' : 'academy';
  }

  function recreateDatabase(name) {
    name = normalizeDatabase(name);
    var DatabaseCtor = SQL_NS || (DB && DB.constructor);
    if (!DatabaseCtor) {
      state.activeDatabase = name;
      return;
    }
    if (DB) {
      try { DB.close(); } catch (e) {}
    }
    DB = new DatabaseCtor();
    if (name === 'stroy') seedDatabaseStroy(DB);
    else seedDatabase(DB);
    state.activeDatabase = name;
  }

  function activateDatabase(name, force) {
    name = normalizeDatabase(name);
    if (!force && state.activeDatabase === name && DB) return;
    recreateDatabase(name);
  }

  function requiredDatabase() {
    var L = state.lessonId ? findLesson(state.lessonId) : null;
    if (L) return L.database || 'academy';
    if (state.page === 'exam') return 'academy';
    return state.activeDatabase || 'academy';
  }

  function normalizeProgress(p) {
    if (!p.tasks || typeof p.tasks !== 'object' || Array.isArray(p.tasks)) p.tasks = {};
    if (!p.quiz || typeof p.quiz !== 'object' || Array.isArray(p.quiz)) p.quiz = {};
    if (!p.attempts || typeof p.attempts !== 'object' || Array.isArray(p.attempts)) p.attempts = {};
    if (!p.completedAt || typeof p.completedAt !== 'object' || Array.isArray(p.completedAt)) p.completedAt = {};
    if (!p.taskItems || typeof p.taskItems !== 'object' || Array.isArray(p.taskItems)) {
      p.taskItems = {};
      Object.keys(p.tasks).forEach(function (id) {
        if (p.tasks[id]) p.taskItems[id + ':0'] = true;
      });
    }
    if (typeof p.startedAt !== 'string') p.startedAt = null;
    return p;
  }

  function loadProgress() {
    try {
      var p = JSON.parse(localStorage.getItem(LS_KEY));
      if (p && p.tasks && p.quiz) return normalizeProgress(p);
    } catch (e) {}
    return { tasks: {}, quiz: {}, attempts: {}, completedAt: {}, taskItems: {}, startedAt: null };
  }
  function saveProgress() {
    try {
      normalizeProgress(state.progress);
      localStorage.setItem(LS_KEY, JSON.stringify(state.progress));
    } catch (e) {}
  }

  /* ---------- SQL ---------- */
  function runSql(sql) {
    try {
      var required = requiredDatabase();
      if (required !== state.activeDatabase) activateDatabase(required);
      var res = DB.exec(sql);
      if (!res.length) return { ok: true, columns: [], rows: [], empty: true };
      return { ok: true, columns: res[0].columns, rows: res[0].values };
    } catch (e) {
      return { ok: false, error: (e && e.message) ? e.message : String(e) };
    }
  }
  function resetDb() {
    recreateDatabase(state.activeDatabase);
  }

  /* ---------- утилиты ---------- */
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmtNum(v) {
    if (typeof v !== 'number') return String(v);
    if (Number.isInteger(v)) return v.toLocaleString('ru-RU');
    return v.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
  }

  var KWSET = {};
  ('SELECT FROM WHERE GROUP BY ORDER HAVING LIMIT OFFSET JOIN INNER LEFT RIGHT FULL OUTER ON AS AND OR NOT ' +
   'IN IS NULL LIKE BETWEEN DISTINCT CASE WHEN THEN ELSE END ASC DESC COUNT SUM AVG MIN MAX COALESCE ROUND WITH OVER ' +
   'PARTITION RANK DENSE_RANK ROW_NUMBER LAG LEAD CAST INTEGER TEXT CREATE TABLE INSERT UPDATE DELETE UNION ALL ' +
   'EXISTS TRUE FALSE FILTER RECURSIVE MATERIALIZED VIEW REFRESH EXPLAIN ANALYZE QUERY PLAN ' +
   'JSON JSON_EACH JSON_OBJECT JSON_EXTRACT JSON_VALID').split(' ').forEach(function (k) { KWSET[k] = true; });

  function highlightSql(sql) {
    var re = /(--[^\n]*)|('(?:[^']|'')*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
    var out = '', last = 0, m;
    while ((m = re.exec(sql)) !== null) {
      out += escHtml(sql.slice(last, m.index));
      if (m[1]) out += '<span class="s-com">' + escHtml(m[1]) + '</span>';
      else if (m[2]) out += '<span class="s-str">' + escHtml(m[2]) + '</span>';
      else if (m[3]) out += '<span class="s-num">' + escHtml(m[3]) + '</span>';
      else if (KWSET[m[4].toUpperCase()]) out += '<span class="s-kw">' + escHtml(m[4]) + '</span>';
      else out += escHtml(m[4]);
      last = re.lastIndex;
    }
    return out + escHtml(sql.slice(last));
  }

  var PILLS = {
    'доставлен': 'p-ok', 'оплачен': 'p-info', 'новый': 'p-warn', 'отменён': 'p-bad', 'отменен': 'p-bad',
    'VIP': 'p-gold', 'Средний': 'p-info', 'Новый': 'p-warn',
    'view': 'p-info', 'cart': 'p-warn', 'checkout': 'p-violet', 'purchase': 'p-ok',
    'Розница': 'p-info', 'Опт': 'p-violet', 'высокая': 'p-ok', 'средняя': 'p-warn', 'низкая': 'p-bad',
    'дорого': 'p-violet', 'дёшево': 'p-info', 'премиум': 'p-violet', 'базовый': 'p-info'
  };

  function cellHtml(v) {
    if (v === null || v === undefined) return '<td class="null-cell"><i>NULL</i></td>';
    if (typeof v === 'number') return '<td class="num">' + fmtNum(v) + '</td>';
    var s = String(v);
    if (PILLS[s]) return '<td><span class="pill ' + PILLS[s] + '">' + escHtml(s) + '</span></td>';
    return '<td>' + escHtml(s) + '</td>';
  }

  /* ---------- график ---------- */
  function maybeChart(cols, rows) {
    if (!rows || rows.length < 1 || rows.length > 20) return '';
    var vi = -1, li = -1;
    for (var i = 0; i < cols.length; i++) {
      (function (ci) {
        var numeric = rows.every(function (r) { return typeof r[ci] === 'number'; });
        if (numeric && vi < 0) vi = ci;
        if (!numeric && li < 0) li = ci;
      })(i);
    }
    if (vi < 0 || li < 0) return '';
    var max = 0;
    rows.forEach(function (r) { if (typeof r[vi] === 'number' && r[vi] > max) max = r[vi]; });
    if (!max) return '';
    var palette = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#ef4444', '#84cc16'];
    var bars = rows.map(function (r, idx) {
      var val = typeof r[vi] === 'number' ? r[vi] : 0;
      var pct = Math.max(2, Math.round(100 * val / max));
      var label = String(r[li]);
      if (label.length > 30) label = label.slice(0, 29) + '…';
      return '<div class="bar-row"><div class="bar-label" title="' + escHtml(String(r[li])) + '">' + escHtml(label) + '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;background:' + palette[idx % palette.length] + '"></div></div>' +
        '<div class="bar-val">' + fmtNum(r[vi]) + '</div></div>';
    }).join('');
    return '<div class="chart"><div class="chart-title">📈 ' + escHtml(cols[vi]) + locText(' by ', ' — по ') + escHtml(cols[li]) + '</div>' + bars + '</div>';
  }

  function renderResult(res, opts) {
    opts = opts || {};
    if (!res.ok) return '<div class="box box-error"><b>' + locText('SQL error:', 'Ошибка SQL:') + '</b> ' + escHtml(res.error) + '</div>';
    if (res.empty || !res.columns.length) return '<div class="box box-note">' + locText('Query executed — 0 rows.', 'Запрос выполнен — 0 строк.') + '</div>';
    var max = opts.max || 100;
    var h = '<div class="table-scroll"><table class="result"><tr>' +
      res.columns.map(function (c) { return '<th>' + escHtml(c) + '</th>'; }).join('') + '</tr>';
    res.rows.slice(0, max).forEach(function (r) { h += '<tr>' + r.map(cellHtml).join('') + '</tr>'; });
    h += '</table></div>';
    if (res.rows.length > max) h += '<div class="more-rows">' + locText('… showing the first ', '… показаны первые ') + max + locText(' of ', ' из ') + res.rows.length + locText(' rows', ' строк') + '</div>';
    if (opts.chart !== false) h += maybeChart(res.columns, res.rows);
    return h;
  }

  /* ---------- сайдбар и прогресс ---------- */
  /* Примерное время изучения разделов */
  var TIMES = {
    l1: '25 мин', l2: '30 мин', l3: '35 мин', l4: '35 мин', l5: '45 мин',
    l6: '35 мин', l7: '30 мин', l8: '45 мин', l9: '30 мин', l10: '40 мин', l11: '40 мин',
    l11set: '30 мин', l12dml: '35 мин', l13erd: '35 мин', l14view: '30 мин', l15func: '30 мин',
    l16cte: '40 мин', l17json: '35 мин', l18perf: '40 мин', l19project: '60 мин',
    cheat: '20 мин', interview: '30 мин', resources: '10 мин', portfolio: '15 мин',
    program: '15 мин', sysanalyst: '15 мин', analyst: '10 мин', coursemap: '10 мин', sqlproject: '20 мин'
  };

  function regularLessons() { return LESSONS.filter(function (l) { return !l.type; }); }
  function getNextLesson(L) {
    var lessons = regularLessons();
    var idx = lessons.indexOf(L);
    if (idx >= 0 && idx < lessons.length - 1) return lessons[idx + 1];
    if (idx === lessons.length - 1) return findLesson('cheat') || findLesson('interview');
    return null;
  }
  function findLesson(id) {
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i];
    return null;
  }

  /* Урок может содержать несколько последовательных заданий.
     L.task остаётся первым заданием для exams и старых сохранений. */
  function getLessonTasks(L) {
    if (!L) return [];
    var tasks = L.task ? [L.task] : [];
    return tasks.concat(Array.isArray(L.extraTasks) ? L.extraTasks : []);
  }

  function getTaskProgressKey(L, index) {
    return L.id + ':' + index;
  }

  function getTaskStateKey(L, index) {
    return getLessonTasks(L).length > 1 ? getTaskProgressKey(L, index) : L.id;
  }

  function isTaskDone(L, index) {
    if (state.progress.taskItems && state.progress.taskItems[getTaskProgressKey(L, index)]) return true;
    /* Старое сохранение помечало урок целиком. Для первого шага это
       засчитываем, а для новой последовательности остальные шаги проверяем отдельно. */
    return index === 0 && !!state.progress.tasks[L.id];
  }

  function isLessonDone(L) {
    var tasks = getLessonTasks(L);
    if (!tasks.length) return true;
    if (tasks.length === 1) return !!state.progress.tasks[L.id] || isTaskDone(L, 0);
    return tasks.every(function (task, index) { return isTaskDone(L, index); });
  }

  function getCurrentTaskIndex(L) {
    var tasks = getLessonTasks(L);
    for (var i = 0; i < tasks.length; i++) {
      if (!isTaskDone(L, i)) return i;
    }
    return Math.max(0, tasks.length - 1);
  }

  function getDisplayedTaskIndex(L) {
    var input = document.getElementById('task-input');
    if (input && input.getAttribute('data-task-index') !== null) {
      var index = Number(input.getAttribute('data-task-index'));
      if (isFinite(index) && index >= 0) return index;
    }
    return getCurrentTaskIndex(L);
  }

  function timeChip(id) {
    return TIMES[id] ? '<span class="nav-time">⏱ ' + TIMES[id].replace('мин', locText('min', 'мин')) + '</span>' : '';
  }

  function renderSidebar() {
    var lessons = regularLessons();
    var nextLesson = null;
    for (var i = 0; i < lessons.length; i++) {
      if (!isLessonDone(lessons[i])) { nextLesson = lessons[i]; break; }
    }

    var statsLesson = findLesson('stats');
    var statsActive = state.page === 'lesson' && state.lessonId === 'stats';
    var h = '';
    if (statsLesson) {
      h += '<div class="nav-section">' + tr('📈 Статистика') + '</div>';
      h += '<a class="nav-item' + (statsActive ? ' active' : '') + '" href="#/lesson/stats">' +
        '<span class="nav-num alt">' + statsLesson.num + '</span>' +
        '<span class="nav-title">' + escHtml(lessonTitle(statsLesson)) + '</span></a>';
    }
    if (nextLesson) {
      h += '<a class="continue-link" href="#/lesson/' + nextLesson.id + '">▶ ' +
        locText('Continue: ', 'Продолжить: ') + escHtml(lessonTitle(nextLesson)) + '</a>';
    } else {
      h += '<div class="continue-link all-done">' + locText('All ', 'Все ') + lessons.length + locText(' lessons completed 🎉', ' уроков пройдены 🎉') + '</div>';
    }
    h += '<div class="nav-section">📚 ' + locText('Lessons', 'Уроки') + '</div>';
    lessons.forEach(function (L) {
      var done = isLessonDone(L);
      var active = state.page === 'lesson' && state.lessonId === L.id;
      h += '<a class="nav-item' + (active ? ' active' : '') + '" href="#/lesson/' + L.id + '">' +
        '<span class="nav-num' + (done ? ' done' : '') + '">' + (done ? '✓' : L.num) + '</span>' +
        '<span class="nav-title">' + escHtml(lessonTitle(L)) + timeChip(L.id) + '</span></a>';
    });
    h += '<div class="nav-section nav-game-title"><a href="#/game">🎮 ' + locText('GAME', 'ИГРА') + '</a></div>';
    var gameLinks = [
      { view: 'expedition', icon: '🗺', title: locText('SQL expedition', 'SQL-экспедиция') },
      { view: 'battle', icon: '⚔', title: locText('SQL battle with combos', 'SQL-битва с комбо') },
      { view: 'bugs', icon: '🐞', title: locText('Bug hunt', 'Баг-охота') },
      { view: 'daily', icon: '📅', title: locText('Daily challenges', 'Ежедневные челленджи') },
      { view: 'missions', icon: '🧭', title: locText('Sandbox missions', 'Песочница-миссии') }
    ];
    gameLinks.forEach(function (item) {
      var active = state.page === 'game' && state.gameView === item.view;
      h += '<a class="nav-item game-nav-item' + (active ? ' active' : '') + '" href="#/game/' + item.view + '">' +
        '<span class="nav-num alt">' + item.icon + '</span><span class="nav-title">' + item.title + '</span></a>';
    });
    h += '<div class="nav-section">🧰 ' + locText('Materials', 'Материалы') + '</div>';
    LESSONS.filter(function (l) { return l.type && l.type !== 'stats'; }).forEach(function (L) {
      var active = state.page === 'lesson' && state.lessonId === L.id;
      h += '<a class="nav-item' + (active ? ' active' : '') + '" href="#/lesson/' + L.id + '">' +
        '<span class="nav-num alt">' + L.num + '</span><span class="nav-title">' + escHtml(lessonTitle(L)) + timeChip(L.id) + '</span></a>';
    });
    h += '<a class="nav-item' + (state.page === 'exam' ? ' active' : '') + '" href="#/exam" aria-label="⏱ ' + locText('Exam', 'Экзамен') + '">' +
      '<span class="nav-num alt">⏱</span> <span class="nav-title">' + locText('Exam', 'Экзамен') + '</span></a>';
    h += '<a class="nav-item' + (state.page === 'express' ? ' active' : '') + '" href="#/quick-test" aria-label="⚡ ' + locText('Express test', 'Экспресс-тест') + '">' +
      '<span class="nav-num alt">⚡</span> <span class="nav-title">' + locText('Express test', 'Экспресс-тест') + '</span></a>';
    h += '<a class="nav-item' + (state.page === 'sandbox' ? ' active' : '') + '" href="#/sandbox">' +
      '<span class="nav-num alt">▶</span><span class="nav-title">' + locText('Sandbox', 'Песочница') + '</span></a>';

    h += '<div class="progress-panel">';
    h += '<div class="nav-section">' + locText('Progress', 'Прогресс') + '</div>';
    h += '<button type="button" class="progress-action" id="export-progress">⬇ ' + locText('Save progress', 'Сохранить прогресс') + '</button>';
    h += '<label class="progress-action" for="import-progress">⬆ ' + locText('Load progress', 'Загрузить прогресс') + '</label>';
    h += '<input type="file" id="import-progress" class="progress-file" accept=".json">';
    h += '<button type="button" class="progress-action reset" id="reset-progress">↺ ' + locText('Reset progress', 'Сбросить прогресс') + '</button>';
    h += '</div>';
    h += '<div class="sidebar-footer">' + locText('Created by:', 'Создатель портала:') + '<br><a href="https://alxbykov.ru" target="_blank" rel="noopener">alxbykov.ru</a><br><a href="http://alxbykov.com" target="_blank" rel="noopener">alxbykov.com</a></div>';
    document.getElementById('nav').innerHTML = h;

    var total = lessons.length;
    var done = lessons.filter(isLessonDone).length;
    document.getElementById('progress-label').textContent = locText('Completed: ', 'Пройдено: ') + done + ' / ' + total;
    document.getElementById('progress-fill').style.width = Math.round((100 * done) / total) + '%';
  }

  function exportProgress() {
    var payload = {
      exportedAt: new Date().toISOString(),
      version: 2,
      data: state.progress,
      game: state.game
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'academ_sql_progress.json';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function importProgress(input) {
    var file = input.files && input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        var data = parsed && parsed.data ? parsed.data : parsed;
        if (!data || !data.tasks || !data.quiz ||
            typeof data.tasks !== 'object' || typeof data.quiz !== 'object' ||
            Array.isArray(data.tasks) || Array.isArray(data.quiz)) {
          throw new Error(locText('the file has no tasks and quiz data', 'в файле отсутствуют tasks и quiz'));
        }
        var importedGame = parsed && parsed.game ? parsed.game : data.game;
        data = normalizeProgress(data);
        delete data.game;
        localStorage.setItem(LS_KEY, JSON.stringify(data));
        if (importedGame && typeof importedGame === 'object' && !Array.isArray(importedGame)) {
          localStorage.setItem(GAME_LS_KEY, JSON.stringify(importedGame));
        }
        state.progress = data;
        location.reload();
      } catch (e) {
        input.value = '';
        alert(locText('Could not load progress: ', 'Не удалось загрузить прогресс: ') + (e && e.message ? e.message : locText('invalid JSON', 'неверный JSON')));
      }
    };
    reader.onerror = function () {
      input.value = '';
      alert(locText('Could not read the progress file.', 'Не удалось прочитать файл прогресса.'));
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!window.confirm(locText('Reset all marks, answers and game progress?', 'Сбросить все отметки, ответы и игровой прогресс?'))) return;
    stopExamTimer();
    stopGameBattleTimer();
    state.exam = null;
    state.battle = null;
    localStorage.removeItem(LS_KEY);
    localStorage.removeItem(GAME_LS_KEY);
    state.progress = { tasks: {}, quiz: {}, attempts: {}, completedAt: {}, taskItems: {}, startedAt: null };
    state.game = freshGameState();
    location.reload();
  }

  /* ---------- статистика ---------- */
  function getQuizStats(L) {
    var quiz = L.quiz || [];
    var saved = state.progress.quiz[L.id];
    var answers = saved && saved.ans && typeof saved.ans === 'object' ? saved.ans : {};
    var answered = 0, correct = 0, wrong = [];
    quiz.forEach(function (q, qi) {
      if (answers[qi] === undefined) return;
      answered++;
      if (answers[qi] === q.answer) correct++;
      else wrong.push({ question: q, index: qi, answer: answers[qi] });
    });
    return { answered: answered, correct: correct, total: quiz.length, wrong: wrong };
  }

  function getProgressStats() {
    var lessons = regularLessons();
    var stats = {
      lessons: lessons, lessonsPassed: 0, tasksSolved: 0, tasksTotal: 0,
      quizAnswered: 0, quizCorrect: 0, quizTotal: 0, rows: [], errors: []
    };
    lessons.forEach(function (L) {
      var done = isLessonDone(L);
      if (done) stats.lessonsPassed++;
      var tasks = getLessonTasks(L);
      stats.tasksTotal += tasks.length;
      tasks.forEach(function (task, index) {
        if (isTaskDone(L, index)) stats.tasksSolved++;
      });
      var quiz = getQuizStats(L);
      stats.quizAnswered += quiz.answered;
      stats.quizCorrect += quiz.correct;
      stats.quizTotal += quiz.total;
      stats.rows.push({ lesson: L, done: done, quiz: quiz });
      quiz.wrong.forEach(function (item) {
        stats.errors.push({ lesson: L, item: item });
      });
    });
    return stats;
  }

  function timeToMinutes(value) {
    var match = String(value || '').match(/(\d+(?:[.,]\d+)?)/);
    return match ? Math.round(parseFloat(match[1].replace(',', '.'))) : 0;
  }

  function formatHours(minutes) {
    return (minutes / 60).toFixed(1).replace('.', locText('.', ',')) + locText(' h', ' ч');
  }

  function formatPaceDate(date) {
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    return pad(date.getDate()) + '.' + pad(date.getMonth() + 1) + '.' + date.getFullYear();
  }

  function getPaceAnalysis(hoursPerDay) {
    var lessons = regularLessons();
    var totalMinutes = 0, completedMinutes = 0, timedMinutes = 0;
    var completedLessons = 0, completionTimes = [];
    lessons.forEach(function (L) {
      var minutes = timeToMinutes(TIMES[L.id]);
      totalMinutes += minutes;
      if (!isLessonDone(L)) return;
      completedLessons++;
      completedMinutes += minutes;
      var stamp = state.progress.completedAt && state.progress.completedAt[L.id];
      var date = stamp ? new Date(stamp) : null;
      if (date && !isNaN(date.getTime())) {
        timedMinutes += minutes;
        completionTimes.push(date.getTime());
      }
    });
    var remainingMinutes = Math.max(0, totalMinutes - completedMinutes);
    var now = new Date();
    var result = {
      totalMinutes: totalMinutes, completedMinutes: completedMinutes,
      remainingMinutes: remainingMinutes, completedLessons: completedLessons,
      totalLessons: lessons.length, actualPace: null, actualFinish: null,
      plannedFinish: null
    };
    if (!remainingMinutes) {
      result.actualFinish = now;
      result.plannedFinish = now;
      return result;
    }
    var dailyMinutes = Number(hoursPerDay) * 60;
    if (isFinite(dailyMinutes) && dailyMinutes > 0) {
      result.plannedFinish = new Date(now.getTime() + (remainingMinutes / dailyMinutes) * DAY_MS);
    }
    if (completionTimes.length && timedMinutes > 0) {
      var start = Math.min.apply(Math, completionTimes);
      if (state.progress.startedAt) {
        var started = new Date(state.progress.startedAt).getTime();
        if (!isNaN(started) && started < start) start = started;
      }
      var elapsedDays = Math.max(1, (now.getTime() - start) / DAY_MS);
      result.actualPace = timedMinutes / elapsedDays;
      if (result.actualPace > 0) {
        result.actualFinish = new Date(now.getTime() + (remainingMinutes / result.actualPace) * DAY_MS);
      }
    }
    return result;
  }

  function renderPaceResult(data, hoursPerDay) {
    var h = '<div class="pace-metrics"><span>' + locText('Lessons completed: <b>', 'Пройдено уроков: <b>') + data.completedLessons + '/' + data.totalLessons + '</b></span>' +
      '<span>' + locText('Remaining: <b>', 'Осталось: <b>') + formatHours(data.remainingMinutes) + '</b>' + locText(' of ', ' из ') + formatHours(data.totalMinutes) + '</span></div>';
    if (!data.remainingMinutes) {
      return h + '<div class="box box-success"><b>' + locText('Course completed!', 'Курс пройден!') + '</b> ' + locText('All lessons are finished.', 'Все уроки завершены.') + '</div>';
    }
    h += '<div>' + locText('Actual pace: ', 'Фактический темп: ') + (data.actualPace ?
      '<b>' + Math.round(data.actualPace) + locText(' min/day</b>', ' мин/день</b>') : locText('not enough data yet', 'пока недостаточно данных')) + '</div>';
    if (data.actualFinish) {
      h += '<div>' + locText('At the actual pace: <b>', 'По фактическому темпу: <b>') + formatPaceDate(data.actualFinish) + '</b></div>';
    }
    if (data.plannedFinish) {
      h += '<div>' + locText('At a workload of ', 'При нагрузке ') + String(hoursPerDay).replace('.', locText('.', ',')) + locText(' h/day: <b>', ' ч/день: <b>') +
        formatPaceDate(data.plannedFinish) + '</b> (' + locText('remaining ', 'остаток ') + formatHours(data.remainingMinutes) + ')</div>';
    } else {
      h += '<div class="box box-warn">' + locText('Enter a workload above 0 to see the date.', 'Укажите нагрузку больше 0, чтобы увидеть дату.') + '</div>';
    }
    return h;
  }

  function updatePaceAnalyzer() {
    var input = document.getElementById('pace-hours');
    var result = document.getElementById('pace-result');
    if (!input || !result) return;
    var hours = parseFloat(String(input.value).replace(',', '.'));
    if (!isFinite(hours) || hours <= 0) {
      result.innerHTML = '<div class="box box-warn">' + locText('Enter a workload above 0.', 'Укажите нагрузку больше 0.') + '</div>';
      return;
    }
    hours = Math.min(24, hours);
    input.value = hours;
    result.innerHTML = renderPaceResult(getPaceAnalysis(hours), hours);
  }

  function renderStats() {
    state.page = 'lesson';
    state.lessonId = 'stats';
    var data = getProgressStats();
    var h = '<div class="lesson-head"><div class="lesson-badge stats-badge">✓</div>' +
      '<div class="lesson-titles"><h2>' + locText('My progress', 'Мой прогресс') + '</h2><p class="sub">' + locText('Summary across lessons, tasks and quizzes', 'Сводка по урокам, заданиям и квизам') + '</p></div></div>';
    h += '<article class="theory stats-page">';
    h += '<h3>📊 ' + locText('Summary', 'Сводка') + '</h3><div class="stats-summary">';
    h += '<div class="stat-card"><span>' + locText('Lessons completed', 'Уроков пройдено') + '</span><b>' + data.lessonsPassed + '/' + data.lessons.length + '</b></div>';
    h += '<div class="stat-card"><span>' + locText('Tasks solved', 'Заданий решено') + '</span><b>' + data.tasksSolved + '/' + data.tasksTotal + '</b></div>';
    h += '<div class="stat-card"><span>' + locText('Quizzes', 'Квиз') + '</span><b>' + locText('Answered ', 'Отвечено ') + data.quizAnswered + '/' + data.quizTotal +
      ', ' + locText('correct ', 'правильных ') + data.quizCorrect + '</b></div>';
    h += '</div>';

    h += '<h3>⏱ ' + locText('Pace analyzer', 'Анализатор темпа') + '</h3><div class="pace-panel">' +
      '<div class="pace-controls"><label for="pace-hours">' + locText('Planned workload', 'Планируемая нагрузка') + '</label>' +
      '<input id="pace-hours" class="pace-input" type="number" min="0.5" max="24" step="0.5" value="5">' +
      '<span>' + locText('h/day', 'ч/день') + '</span><button type="button" class="btn btn-small" id="pace-calculate">' + locText('Calculate', 'Рассчитать') + '</button></div>' +
      '<div id="pace-result" class="pace-result" aria-live="polite"></div></div>';

    h += '<h3>📚 ' + locText('Progress by lesson', 'Прогресс по урокам') + '</h3><div class="table-wrap"><table class="stats-table">' +
      '<thead><tr><th>' + locText('Lesson', 'Урок') + '</th><th>' + locText('Task', 'Задание') + '</th><th>' + locText('Quiz', 'Квиз') + '</th></tr></thead><tbody>';
    data.rows.forEach(function (row) {
      var L = row.lesson;
      h += '<tr><td><div class="stats-lesson"><a href="#/lesson/' + L.id + '">' + L.num + '. ' + escHtml(lessonTitle(L)) + '</a>' +
        '<button type="button" class="btn btn-small retry-quiz" data-retry-quiz="' + L.id + '">' + locText('Retry', 'Пройти заново') + '</button></div></td>' +
        '<td class="stats-mark ' + (row.done ? 'done' : '') + '">' + (row.done ? '✓' : '—') + '</td>' +
        '<td><b>' + row.quiz.correct + '/' + row.quiz.total + '</b><small>' + locText('answered ', 'отвечено ') + row.quiz.answered + '</small></td></tr>';
    });
    h += '</tbody></table></div>';

    h += '<h3>❌ ' + locText('My mistakes', 'Мои ошибки') + '</h3>';
    if (!data.errors.length) {
      h += '<div class="box box-note">' + locText('No mistakes yet — great!', 'Пока нет ошибок — отлично!') + '</div>';
    } else {
      data.rows.forEach(function (row) {
        if (!row.quiz.wrong.length) return;
        h += '<div class="error-group"><div class="error-group-head"><b>' + escHtml(lessonTitle(row.lesson)) + '</b>' +
          '<button type="button" class="btn btn-small retry-quiz" data-retry-quiz="' + row.lesson.id + '">' + locText('Retry', 'Пройти заново') + '</button></div>';
        row.quiz.wrong.forEach(function (item) {
          var q = item.question;
          var lq = locQuiz(row.lesson, item.index, q);
          var given = lq.options[item.answer] !== undefined ? lq.options[item.answer] : String(item.answer);
          h += '<div class="error-item"><p><b>' + locText('Question ', 'Вопрос ') + (item.index + 1) + ':</b> ' + escHtml(lq.q) + '</p>' +
            '<p><b>' + locText('Your answer:', 'Твой ответ:') + '</b> ' + escHtml(given) + '</p>' +
            '<p><b>' + locText('Correct answer:', 'Правильный ответ:') + '</b> ' + escHtml(lq.options[q.answer]) + '</p>' +
            '<p><b>' + locText('Explanation:', 'Объяснение:') + '</b> ' + escHtml(lq.explain) + '</p></div>';
        });
        h += '</div>';
      });
    }
    h += '<div class="stats-actions"><button type="button" class="btn btn-danger" id="reset-all-progress">' + locText('Start over', 'Начать всё заново') + '</button></div>';
    h += '</article>';
    setContent(h);
    updatePaceAnalyzer();
  }

  function retryQuiz(id) {
    delete state.progress.quiz[id];
    saveProgress();
    location.hash = '#/lesson/' + id;
    renderLesson(id);
    renderSidebar();
  }

  /* ---------- ИГРА: пять режимов, всё хранится локально ---------- */
  function freshGameState() {
    return {
      xp: 0,
      awards: {},
      expedition: {},
      badges: {},
      battle: { bestScore: 0, bestCombo: 0, plays: 0, history: [] },
      challenges: { bug: {}, daily: {}, mission: {} },
      dailyMeta: { lastDate: null, streak: 0, bestStreak: 0 },
      interviewRead: {}
    };
  }

  function gameObject(value) {
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function loadGameState() {
    var base = freshGameState();
    try {
      var raw = localStorage.getItem(GAME_LS_KEY);
      var saved = raw ? JSON.parse(raw) : null;
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return base;
      var xp = Number(saved.xp);
      base.xp = isFinite(xp) && xp >= 0 ? Math.floor(xp) : 0;
      ['awards', 'expedition', 'badges', 'interviewRead'].forEach(function (key) {
        base[key] = gameObject(saved[key]);
      });
      if (saved.battle && typeof saved.battle === 'object') {
        base.battle.bestScore = Math.max(0, Number(saved.battle.bestScore) || 0);
        base.battle.bestCombo = Math.max(0, Number(saved.battle.bestCombo) || 0);
        base.battle.plays = Math.max(0, Number(saved.battle.plays) || 0);
        base.battle.history = Array.isArray(saved.battle.history) ? saved.battle.history.filter(function (run) {
          return run && typeof run === 'object';
        }).slice(0, 5) : [];
      }
      if (saved.challenges && typeof saved.challenges === 'object') {
        ['bug', 'daily', 'mission'].forEach(function (type) {
          base.challenges[type] = gameObject(saved.challenges[type]);
        });
      }
      if (saved.dailyMeta && typeof saved.dailyMeta === 'object') {
        base.dailyMeta.lastDate = typeof saved.dailyMeta.lastDate === 'string' ? saved.dailyMeta.lastDate : null;
        base.dailyMeta.streak = Math.max(0, Number(saved.dailyMeta.streak) || 0);
        base.dailyMeta.bestStreak = Math.max(base.dailyMeta.streak, Number(saved.dailyMeta.bestStreak) || 0);
      }
    } catch (e) {}
    return base;
  }

  function saveGameState() {
    try { localStorage.setItem(GAME_LS_KEY, JSON.stringify(state.game)); } catch (e) {}
  }

  function awardGame(key, amount) {
    if (!state.game.awards[key] && amount > 0) {
      state.game.awards[key] = amount;
      state.game.xp += amount;
    }
  }

  function getGameLevel() {
    var level = Math.floor(state.game.xp / 200) + 1;
    var titles = locText(['Beginner', 'Explorer', 'Analyst', 'SQL master', 'SQL legend'], ['Новичок', 'Исследователь', 'Аналитик', 'SQL-мастер', 'Легенда SQL']);
    return { level: level, title: titles[Math.min(level - 1, titles.length - 1)] };
  }

  function getGameStars() {
    return regularLessons().reduce(function (total, L) {
      var g = state.game.expedition[L.id] || {};
      return total + (L.task && g.task ? 1 : 0) + (g.quiz ? 1 : 0);
    }, 0);
  }

  function getGameStarsTotal() {
    return regularLessons().reduce(function (total, L) {
      return total + (L.task ? 1 : 0) + (L.quiz && L.quiz.length ? 1 : 0);
    }, 0);
  }

  function isGameLessonDone(L) {
    return isLessonDone(L);
  }

  function syncGameProgress() {
    regularLessons().forEach(function (L) {
      if (!state.game.expedition[L.id]) state.game.expedition[L.id] = {};
      var g = state.game.expedition[L.id];
      if (isGameLessonDone(L) && !g.task) {
        g.task = true;
        if (L.task) awardGame('expedition-' + L.id + '-task', 20);
      }
      var qs = getQuizStats(L);
      var perfect = qs.total > 0 && qs.answered === qs.total && qs.correct === qs.total;
      if (perfect && !g.quiz) {
        g.quiz = true;
        awardGame('expedition-' + L.id + '-quiz', 15);
      }
    });
  }

  function isGameLevelUnlocked(index) {
    if (index <= 0) return true;
    var previous = regularLessons()[index - 1];
    if (!previous) return false;
    var g = state.game.expedition[previous.id];
    return isGameLessonDone(previous) || !!(g && g.task);
  }

  function gameChallengeCompleted(type, id) {
    var cs = state.game.challenges[type] && state.game.challenges[type][id];
    return !!(cs && cs.completed);
  }

  function getGameBadgeDefinitions() {
    var lessons = regularLessons();
    var passed = lessons.filter(isGameLessonDone).length;
    var perfect = lessons.filter(function (L) {
      var qs = getQuizStats(L);
      return qs.total > 0 && qs.answered === qs.total && qs.correct === qs.total;
    }).length;
    var quizLessons = lessons.filter(function (L) { return L.quiz && L.quiz.length; }).length;
    var interviewRead = Object.keys(state.game.interviewRead).filter(function (key) {
      var number = Number(key);
      return state.game.interviewRead[key] && number >= 1 && number <= 21;
    }).length;
    var badges = [
      { id: 'first-task', title: locText('First step', 'Первый шаг'), description: locText('Solve the first task', 'Решить первое задание'), done: passed >= 1 },
      { id: 'lessons-5', title: locText('Five lessons', 'Пятёрка'), description: locText('Complete 5 lessons', 'Пройти 5 уроков'), done: passed >= 5 },
      { id: 'lessons-10', title: locText('Ten lessons', 'Десятка'), description: locText('Complete 10 lessons', 'Пройти 10 уроков'), done: passed >= 10 },
      { id: 'lessons-all', title: locText('Whole map', 'Вся карта'), description: locText('Complete all ', 'Пройти все ') + lessons.length + locText(' lessons', ' уроков'), done: passed >= lessons.length },
      { id: 'quiz-first', title: locText('Spot on', 'Точно в цель'), description: locText('Ace a quiz with no mistakes', 'Пройти квиз без ошибок'), done: perfect >= 1 },
      { id: 'quiz-10', title: locText('Quiz master', 'Квиз-мастер'), description: locText('Ace 10 quizzes with no mistakes', 'Пройти 10 квизов без ошибок'), done: perfect >= 10 },
      { id: 'quiz-all', title: locText('Flawless', 'Без ошибок'), description: locText('Ace all ', 'Пройти все ') + quizLessons + locText(' quizzes with no mistakes', ' квизов без ошибок'), done: quizLessons > 0 && perfect >= quizLessons },
      { id: 'interview-7', title: locText('Ready to talk', 'Готов к разговору'), description: locText('Open 7 answers in “Interview prep”', 'Открыть 7 ответов в «Собеседовании»'), done: interviewRead >= 7 },
      { id: 'interview-21', title: locText('Interview ready', 'Готов к собеседованию'), description: locText('Open all 21 answers in “Interview prep”', 'Открыть все 21 ответ в «Собеседовании»'), done: interviewRead >= 21 },
      { id: 'daily-3', title: locText('Three days in a row', 'Три дня подряд'), description: locText('A 3-day daily-challenge streak', 'Серия ежедневных челленджей — 3 дня'), done: state.game.dailyMeta.bestStreak >= 3 },
      { id: 'daily-7', title: locText('SQL week', 'Неделя SQL'), description: locText('A 7-day daily-challenge streak', 'Серия ежедневных челленджей — 7 дней'), done: state.game.dailyMeta.bestStreak >= 7 },
      { id: 'bug-master', title: locText('Bug hunter', 'Ловец багов'), description: locText('Fix every bug', 'Исправить все баги'), done: GAME_BUGS.every(function (bug) { return gameChallengeCompleted('bug', bug.id); }) },
      { id: 'mission-master', title: locText('Missions complete', 'Миссии выполнены'), description: locText('Finish all sandbox missions', 'Завершить все миссии песочницы'), done: GAME_MISSIONS.every(function (mission) { return gameChallengeCompleted('mission', mission.id); }) },
      { id: 'battle-500', title: locText('500 in battle', '500 в битве'), description: locText('Score 500 points in an SQL battle', 'Набрать 500 очков в SQL-битве'), done: state.game.battle.bestScore >= 500 }
    ];
    GAME_BUGS.forEach(function (bug) {
      badges.push({ id: 'bug-' + bug.id, title: locText('Bug: ', 'Баг: ') + locGameField('bug', bug, 'title', bug.title), description: locText('Fix the bug in the query', 'Исправить ошибку в запросе'), done: gameChallengeCompleted('bug', bug.id) });
    });
    return badges;
  }

  function syncGameBadges() {
    getGameBadgeDefinitions().forEach(function (badge) {
      if (badge.done && !state.game.badges[badge.id]) {
        state.game.badges[badge.id] = true;
        awardGame('badge-' + badge.id, 25);
      }
    });
  }

  var GAME_BUGS = [
    {
      id: 'missing-where', title: 'Забытый WHERE',
      description: 'Нужны id и total только доставленных заказов. В исходном запросе отсутствует условие.',
      broken: 'SELECT id, total FROM orders;',
      solution: "SELECT id, total FROM orders WHERE status = 'доставлен' ORDER BY id;",
      hint: 'Добавьте WHERE status = \'доставлен\' и ORDER BY id.',
      ordered: true
    },
    {
      id: 'wrong-join', title: 'Неправильный JOIN',
      description: 'Нужны клиенты, у которых нет заказов. INNER JOIN оставляет только покупателей.',
      broken: 'SELECT c.name FROM customers c JOIN orders o ON o.customer_id = c.id;',
      solution: 'SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL ORDER BY c.name;',
      hint: 'Используйте LEFT JOIN и оставьте строки, где o.id IS NULL.',
      ordered: true
    },
    {
      id: 'null-filter', title: 'Ошибка с NULL',
      description: 'Нужны сотрудники без руководителя. Сравнение manager_id = NULL ничего не найдёт.',
      broken: 'SELECT name, manager_id FROM employees WHERE manager_id = NULL;',
      solution: 'SELECT name, manager_id FROM employees WHERE manager_id IS NULL ORDER BY name;',
      hint: 'Для проверки пустого значения используйте IS NULL.',
      ordered: true
    },
    {
      id: 'wrong-group', title: 'Потерянная группировка',
      description: 'Нужен средний чек отдельно по каждому статусу заказа.',
      broken: 'SELECT status, AVG(total) AS avg_check FROM orders;',
      solution: 'SELECT status, ROUND(AVG(total), 2) AS avg_check FROM orders GROUP BY status ORDER BY status;',
      hint: 'Добавьте GROUP BY status; для аккуратного результата округлите среднее.',
      ordered: true
    }
  ];

  var GAME_MISSIONS = [
    {
      id: 'orphan-customers', title: 'Клиенты без заказов',
      description: 'Найдите клиентов без заказов и покажите название и количество заказов — оно должно быть 0.',
      starter: '-- Используйте LEFT JOIN, GROUP BY и HAVING',
      solution: 'SELECT c.name, COUNT(o.id) AS orders_count FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id, c.name HAVING COUNT(o.id) = 0 ORDER BY c.name;',
      hint: 'COUNT(o.id) посчитает только реальные заказы; оставьте группы с COUNT(o.id) = 0.',
      ordered: true
    },
    {
      id: 'revenue', title: 'Общая выручка',
      description: 'Посчитайте сумму total по всем заказам и округлите результат до двух знаков.',
      starter: '-- Напишите агрегатный SELECT',
      solution: 'SELECT ROUND(SUM(total), 2) AS revenue FROM orders;',
      hint: 'SUM(total) даст сумму, ROUND(..., 2) округлит результат.'
    },
    {
      id: 'top-products', title: 'Топ-3 по цене',
      description: 'Выведите name и price трёх самых дорогих товаров.',
      starter: '-- ORDER BY price DESC + LIMIT 3',
      solution: 'SELECT name, price FROM products ORDER BY price DESC, name LIMIT 3;',
      hint: 'Сортируйте по price DESC и ограничьте результат LIMIT 3.',
      ordered: true
    },
    {
      id: 'order-items-revenue', title: 'Выручка позиций',
      description: 'Посчитайте выручку по order_items: quantity × unit_price.',
      starter: '-- SUM(quantity * unit_price)',
      solution: 'SELECT ROUND(SUM(quantity * unit_price), 2) AS revenue FROM order_items;',
      hint: 'Умножьте quantity на unit_price внутри SUM.'
    },
    {
      id: 'department-staff', title: 'Штат по отделам',
      description: 'Для каждого отдела покажите название и количество сотрудников.',
      starter: '-- LEFT JOIN departments + employees',
      solution: 'SELECT d.name AS department, COUNT(e.id) AS staff FROM departments d LEFT JOIN employees e ON e.department_id = d.id GROUP BY d.id, d.name ORDER BY d.name;',
      hint: 'Начните с departments, используйте LEFT JOIN и COUNT(e.id), затем GROUP BY.',
      ordered: true
    }
  ];

  var GAME_DAILY = [
    { title: 'Заказы дня', description: 'Посчитайте общее количество заказов.', starter: '-- COUNT(*) FROM orders', solution: 'SELECT COUNT(*) AS total FROM orders;', hint: 'Нужен COUNT(*) по таблице orders.' },
    { title: 'Клиенты дня', description: 'Посчитайте количество клиентов.', starter: '-- COUNT(*) FROM customers', solution: 'SELECT COUNT(*) AS total FROM customers;', hint: 'Нужен COUNT(*) по таблице customers.' },
    { title: 'Выручка дня', description: 'Посчитайте сумму total по заказам.', starter: '-- SUM(total) FROM orders', solution: 'SELECT ROUND(SUM(total), 2) AS revenue FROM orders;', hint: 'SUM(total) и ROUND до двух знаков.' },
    { title: 'Товары дня', description: 'Выведите трёх самых дорогих товаров.', starter: '-- ORDER BY price DESC LIMIT 3', solution: 'SELECT name, price FROM products ORDER BY price DESC, name LIMIT 3;', hint: 'Сортировка по цене по убыванию и LIMIT 3.', ordered: true },
    { title: 'Города дня', description: 'Выведите уникальные города клиентов по алфавиту.', starter: '-- DISTINCT city FROM customers', solution: 'SELECT DISTINCT city FROM customers ORDER BY city;', hint: 'DISTINCT уберёт повторы, ORDER BY отсортирует города.', ordered: true },
    { title: 'События дня', description: 'Посчитайте события по каждому типу.', starter: '-- GROUP BY event_type', solution: 'SELECT event_type, COUNT(*) AS total FROM user_events GROUP BY event_type ORDER BY event_type;', hint: 'COUNT(*) и GROUP BY event_type; отсортируйте по типу.', ordered: true },
    { title: 'Позиции дня', description: 'Посчитайте выручку по order_items.', starter: '-- quantity × unit_price', solution: 'SELECT ROUND(SUM(quantity * unit_price), 2) AS revenue FROM order_items;', hint: 'SUM(quantity * unit_price) по order_items.' }
  ];

  function getGameDateKey() {
    var d = new Date();
    function pad(n) { return String(n).padStart(2, '0'); }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function getGameChallenge(type, id) {
    var item = null;
    if (type === 'bug') item = GAME_BUGS.find(function (bug) { return bug.id === id; });
    if (type === 'mission') item = GAME_MISSIONS.find(function (mission) { return mission.id === id; });
    if (type === 'daily') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(id)) return null;
      var day = Math.floor(Date.parse(id + 'T00:00:00Z') / DAY_MS);
      if (!isFinite(day)) return null;
      item = Object.assign({}, GAME_DAILY[((day % GAME_DAILY.length) + GAME_DAILY.length) % GAME_DAILY.length], { id: id });
    }
    return item || null;
  }

  function getGameChallengeState(type, id) {
    if (!state.game.challenges[type]) state.game.challenges[type] = {};
    var cs = state.game.challenges[type][id];
    if (!cs || typeof cs !== 'object' || Array.isArray(cs)) cs = {};
    if (typeof cs.completed !== 'boolean') cs.completed = false;
    if (typeof cs.hint !== 'boolean') cs.hint = false;
    if (typeof cs.solution !== 'boolean') cs.solution = false;
    cs.wrong = Math.max(0, Number(cs.wrong) || 0);
    cs.bestScore = Math.max(0, Number(cs.bestScore) || 0);
    state.game.challenges[type][id] = cs;
    return cs;
  }

  function getGameChallengeScore(cs) {
    return Math.max(0, 1000 - (cs.hint ? 200 : 0) - (cs.solution ? 400 : 0) - (cs.wrong || 0) * 50);
  }

  function updateGameChallengeRating(cs) {
    var score = document.querySelector('.game-score b');
    if (score) score.textContent = getGameChallengeScore(cs);
  }

  function renderGameChallenge(type, item) {
    if (!item) return '<div class="box box-error">' + locText('Challenge not found.', 'Челлендж не найден.') + '</div>';
    var cs = getGameChallengeState(type, item.id);
    var draftKey = type + ':' + item.id;
    if (state.challengeDrafts[draftKey] === undefined) state.challengeDrafts[draftKey] = item.broken || locGameField(type, item, 'starter', item.starter) || '';
    var h = '<div class="game-challenge">';
    h += '<div class="game-challenge-head"><div><h3>' + escHtml(locGameField(type, item, 'title', item.title)) + '</h3><p>' + escHtml(locGameField(type, item, 'description', item.description)) + '</p></div>' +
      '<span class="game-score">' + locText('Rating: <b>', 'Рейтинг: <b>') + getGameChallengeScore(cs) + '</b></span></div>';
    if (item.broken) h += '<div class="game-label">' + locText('Original query with a bug', 'Исходный запрос с ошибкой') + '</div><pre class="game-sql"><code>' + escHtml(item.broken) + '</code></pre>';
    h += '<label class="game-label" for="game-challenge-input">' + locText('Your fixed query', 'Ваш исправленный запрос') + '</label>';
    h += '<textarea id="game-challenge-input" data-type="' + type + '" data-id="' + escHtml(item.id) + '" spellcheck="false">' + escHtml(state.challengeDrafts[draftKey]) + '</textarea>';
    h += '<div class="game-actions">' +
      '<button type="button" class="btn primary" data-game-action="challenge-check" data-type="' + type + '" data-id="' + escHtml(item.id) + '">✔ ' + locText('Check', 'Проверить') + '</button>' +
      '<button type="button" class="btn" data-game-action="challenge-hint" data-type="' + type + '" data-id="' + escHtml(item.id) + '">💡 ' + locText('Hint −200', 'Подсказка −200') + '</button>' +
      '<button type="button" class="btn" data-game-action="challenge-solution" data-type="' + type + '" data-id="' + escHtml(item.id) + '">👀 ' + locText('Solution −400', 'Решение −400') + '</button></div>';
    if (cs.hint) h += '<div class="box box-hint">💡 ' + escHtml(locGameField(type, item, 'hint', item.hint)) + '</div>';
    if (cs.solution) h += '<div class="box box-solution"><b>' + locText('Reference:', 'Эталон:') + '</b><pre class="game-sql"><code>' + escHtml(item.solution) + '</code></pre></div>';
    if (cs.completed) h += '<div class="box box-success">✅ ' + locText('Solved! Best rating: <b>', 'Решено! Лучший рейтинг: <b>') + cs.bestScore + '</b>.</div>';
    h += '<div id="game-challenge-result" aria-live="polite"></div></div>';
    return h;
  }

  function bindGameInputs() {
    var input = document.getElementById('game-challenge-input');
    if (!input) return;
    input.addEventListener('input', function () {
      var type = input.getAttribute('data-type');
      var id = input.getAttribute('data-id');
      if (type && id) state.challengeDrafts[type + ':' + id] = input.value;
    });
    input.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        var button = document.querySelector('[data-game-action="challenge-check"]');
        if (button) handleGameAction(button);
      }
    });
  }

  function syncGameDraft() {
    var input = document.getElementById('game-challenge-input');
    if (!input) return;
    var type = input.getAttribute('data-type');
    var id = input.getAttribute('data-id');
    if (type && id) state.challengeDrafts[type + ':' + id] = input.value;
  }

  function isGameSqlSafe(sql) {
    var value = String(sql || '');
    var quote = null, lineComment = false, blockComment = false, seenSemicolon = false;
    var tokens = [];
    for (var i = 0; i < value.length; i++) {
      var ch = value[i], next = value[i + 1];
      if (lineComment) { if (ch === '\n') lineComment = false; continue; }
      if (blockComment) {
        if (ch === '*' && next === '/') { blockComment = false; i++; }
        continue;
      }
      if (seenSemicolon && !/\s/.test(ch)) return false;
      if (quote) {
        if (ch === quote) {
          if (next === quote) i++;
          else quote = null;
        }
        continue;
      }
      if (ch === '-' && next === '-') { lineComment = true; i++; continue; }
      if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
      if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
      if (ch === ';') { seenSemicolon = true; continue; }
      if (/[A-Za-z_]/.test(ch)) {
        var start = i;
        while (i + 1 < value.length && /[A-Za-z0-9_]/.test(value[i + 1])) i++;
        tokens.push(value.slice(start, i + 1).toLowerCase());
      }
    }
    if (!tokens.length || (tokens[0] !== 'select' && tokens[0] !== 'with')) return false;
    var dangerous = ['insert', 'update', 'delete', 'create', 'drop', 'alter', 'replace', 'attach', 'detach', 'pragma', 'vacuum', 'reindex'];
    return !tokens.some(function (token) { return dangerous.indexOf(token) >= 0; });
  }

  function updateDailyStreak(dateKey) {
    var meta = state.game.dailyMeta;
    if (meta.lastDate === dateKey) return;
    var difference = meta.lastDate ? Math.round((Date.parse(dateKey + 'T00:00:00Z') - Date.parse(meta.lastDate + 'T00:00:00Z')) / DAY_MS) : NaN;
    meta.streak = difference === 1 ? meta.streak + 1 : 1;
    meta.lastDate = dateKey;
    meta.bestStreak = Math.max(meta.bestStreak || 0, meta.streak);
  }

  function getCurrentDailyStreak() {
    var meta = state.game.dailyMeta;
    if (!meta.lastDate) return 0;
    var difference = Math.round((Date.parse(getGameDateKey() + 'T00:00:00Z') - Date.parse(meta.lastDate + 'T00:00:00Z')) / DAY_MS);
    return difference === 0 || difference === 1 ? meta.streak : 0;
  }

  function checkGameChallenge(type, id) {
    var item = getGameChallenge(type, id);
    var input = document.getElementById('game-challenge-input');
    var result = document.getElementById('game-challenge-result');
    if (!item || !input) return;
    syncGameDraft();
    var cs = getGameChallengeState(type, id);
    if (!isGameSqlSafe(input.value)) {
      cs.wrong++;
      saveGameState();
      updateGameChallengeRating(cs);
      if (result) result.innerHTML = '<div class="box box-error">' + locText('Use a single SELECT or WITH query. Changing data in game missions is not allowed.', 'Используйте один SELECT или WITH-запрос. Изменения данных в игровых миссиях запрещены.') + '</div>';
      return;
    }
    activateDatabase('academy');
    var user = runSql(input.value);
    if (!user.ok || !user.columns.length) {
      cs.wrong++;
      saveGameState();
      updateGameChallengeRating(cs);
      if (result) result.innerHTML = '<div class="box box-error"><b>' + locText('Query error:', 'Ошибка запроса:') + '</b> ' + escHtml(user.ok ? locText('a SELECT returning rows is required', 'нужен SELECT, возвращающий строки') : user.error) + '</div>';
      return;
    }
    var comparison = compareTaskResult(user, item);
    if (!comparison.ok) {
      cs.wrong++;
      saveGameState();
      updateGameChallengeRating(cs);
      if (result) result.innerHTML = '<div class="box box-warn">' + locText('The result does not match the goal. Current rating: <b>', 'Результат не совпал с целью. Текущий рейтинг: <b>') + getGameChallengeScore(cs) + '</b>. ' + locText('Check the condition, JOIN, NULL or GROUP BY.', 'Проверьте условие, JOIN, NULL или GROUP BY.') + '</div>' + renderTaskComparison(user, comparison.expected);
      return;
    }
    var first = !cs.completed;
    cs.completed = true;
    cs.bestScore = Math.max(cs.bestScore || 0, getGameChallengeScore(cs));
    if (first) {
      awardGame(type + '-' + id, type === 'daily' ? 40 : 30);
      if (type === 'daily') updateDailyStreak(id);
    }
    syncGameProgress();
    syncGameBadges();
    saveGameState();
    renderGame(state.gameView);
    renderSidebar();
  }

  function handleGameChallengeAction(action, type, id) {
    if (action === 'challenge-select') {
      if (type === 'bug') state.selectedBug = id;
      if (type === 'mission') state.selectedMission = id;
      renderGame(state.gameView);
      renderSidebar();
      return;
    }
    syncGameDraft();
    var item = getGameChallenge(type, id);
    if (!item) return;
    var cs = getGameChallengeState(type, id);
    if (action === 'challenge-check') { checkGameChallenge(type, id); return; }
    if (action === 'challenge-hint') cs.hint = true;
    if (action === 'challenge-solution') { cs.solution = true; cs.hint = true; }
    saveGameState();
    renderGame(state.gameView);
    renderSidebar();
  }

  function getGameBattlePool() {
    var pool = expressQuestionPool().map(function (item) {
      return { lessonId: item.lesson.id, qi: item.index, q: item.question };
    });
    var sysanalyst = findLesson('sysanalyst');
    if (sysanalyst) (sysanalyst.quiz || []).forEach(function (q, qi) {
      pool.push({ lessonId: sysanalyst.id, qi: qi, q: q });
    });
    return pool;
  }

  function getGameBattleRank(score) {
    if (score >= 1800) return locText('SQL legend', 'Легенда SQL');
    if (score >= 1200) return locText('SQL master', 'SQL-мастер');
    if (score >= 600) return locText('Analyst', 'Аналитик');
    return locText('Beginner', 'Новичок');
  }

  function stopGameBattleTimer() {
    if (gameBattleTimer) clearInterval(gameBattleTimer);
    gameBattleTimer = null;
  }

  function startGameBattleTimer() {
    stopGameBattleTimer();
    if (!state.battle || state.battle.answered || state.battle.finished) return;
    gameBattleTimer = setInterval(function () {
      if (!state.battle || state.battle.answered || state.battle.finished || state.page !== 'game' || state.gameView !== 'battle') {
        stopGameBattleTimer();
        return;
      }
      state.battle.timeLeft--;
      if (state.battle.timeLeft <= 0) { state.battle.timeLeft = 0; battleTimeout(); return; }
      var timer = document.getElementById('battle-timer');
      if (timer) timer.textContent = '⏱ ' + state.battle.timeLeft + locText(' s', ' с');
    }, 1000);
  }

  function startGameBattle() {
    stopGameBattleTimer();
    var pool = getGameBattlePool();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    state.battle = {
      questions: pool.slice(0, 8), index: 0, score: 0, combo: 0, bestCombo: 0,
      timeLeft: 20, answered: false, feedback: null, finished: false
    };
    state.gameView = 'battle';
    renderGame('battle');
    renderSidebar();
    startGameBattleTimer();
  }

  function battleTimeout() {
    if (!state.battle || state.battle.answered || state.battle.finished) return;
    stopGameBattleTimer();
    state.battle.answered = true;
    state.battle.combo = 0;
    state.battle.feedback = { correct: false, timeout: true, selected: null, points: 0 };
    renderGame('battle');
    renderSidebar();
  }

  function answerGameBattle(option) {
    var b = state.battle;
    if (!b || b.answered || b.finished || !b.questions[b.index]) return;
    var item = b.questions[b.index];
    if (option < 0 || option >= item.q.options.length) return;
    b.answered = true;
    stopGameBattleTimer();
    var correct = option === item.q.answer;
    var points = 0;
    if (correct) {
      b.combo++;
      b.bestCombo = Math.max(b.bestCombo, b.combo);
      points = 100 + (b.combo - 1) * 25 + b.timeLeft * 5;
      b.score += points;
    } else b.combo = 0;
    b.feedback = { correct: correct, selected: option, timeout: false, points: points };
    renderGame('battle');
    renderSidebar();
  }

  function finishGameBattle() {
    if (!state.battle || state.battle.finished) return;
    stopGameBattleTimer();
    var b = state.battle;
    b.finished = true;
    state.game.battle.plays++;
    var run = { id: state.game.battle.plays, score: b.score, combo: b.bestCombo, date: new Date().toISOString() };
    state.game.battle.history.push(run);
    state.game.battle.history.sort(function (a, c) { return c.score - a.score; });
    state.game.battle.history = state.game.battle.history.slice(0, 5);
    state.game.battle.bestScore = Math.max(state.game.battle.bestScore, b.score);
    state.game.battle.bestCombo = Math.max(state.game.battle.bestCombo, b.bestCombo);
    awardGame('battle-run-' + run.id, Math.max(10, Math.round(b.score / 10)));
    syncGameBadges();
    saveGameState();
    renderGame('battle');
    renderSidebar();
  }

  function nextGameBattle() {
    var b = state.battle;
    if (!b || !b.answered || b.finished) return;
    if (b.index >= b.questions.length - 1) { finishGameBattle(); return; }
    b.index++;
    b.answered = false;
    b.feedback = null;
    b.timeLeft = 20;
    renderGame('battle');
    renderSidebar();
    startGameBattleTimer();
  }

  function renderGameBattleLeaderboard() {
    var history = state.game.battle.history.slice().sort(function (a, b) { return b.score - a.score; });
    if (!history.length) return '<p class="game-muted">' + locText('The local leaderboard will appear after your first battle.', 'Локальный рейтинг появится после первой битвы.') + '</p>';
    var h = '<h3>🏆 ' + locText('Local leaderboard', 'Локальный рейтинг') + '</h3><div class="table-wrap"><table><thead><tr><th>' + locText('Rank', 'Место') + '</th><th>' + locText('Score', 'Счёт') + '</th><th>' + locText('Combo', 'Комбо') + '</th><th>' + locText('Date', 'Дата') + '</th></tr></thead><tbody>';
    history.forEach(function (run, i) {
      h += '<tr><td>' + (i + 1) + '</td><td>' + escHtml(run.score) + '</td><td>' + escHtml(run.combo) + '</td><td>' + escHtml(String(run.date || '').slice(0, 10)) + '</td></tr>';
    });
    return h + '</tbody></table></div>';
  }

  function renderGameBattle() {
    var best = state.game.battle;
    if (!state.battle) {
      var h = '<div class="game-view-head"><a class="btn btn-small" href="#/game">← ' + locText('All modes', 'Все режимы') + '</a><h3>⚔️ ' + locText('SQL battle with combos', 'SQL-битва с комбо') + '</h3></div>';
      h += '<p>' + locText('8 random questions from the same bank used in the express test and lesson quizzes. 20 seconds per answer.', '8 случайных вопросов из того же банка, что используется в экспресс-тесте и квизах уроков. На каждый ответ — 20 секунд.') + '</p>';
      h += '<div class="box box-note">' + locText('For a correct answer: 100 points + 25 for each next one in a streak + 5 for each remaining second. A mistake or a timeout resets the combo.', 'За верный ответ: 100 очков + 25 за каждый следующий в серии + 5 за каждую оставшуюся секунду. Ошибка или timeout обнуляет комбо.') + '</div>';
      h += '<div class="game-summary"><div class="stat-card"><span>' + locText('Best score', 'Лучший счёт') + '</span><b>' + best.bestScore + '</b></div><div class="stat-card"><span>' + locText('Best streak', 'Лучшая серия') + '</span><b>' + best.bestCombo + '</b></div><div class="stat-card"><span>' + locText('Attempts', 'Попыток') + '</span><b>' + best.plays + '</b></div></div>';
      h += '<button class="btn primary game-big-button" data-game-action="battle-start">▶ ' + locText('Start the battle', 'Начать битву') + '</button>';
      h += '<p class="game-muted">' + locText('A separate exam with SQL tasks is available at <a href="#/exam">#/exam</a>.', 'Отдельный экзамен с SQL-заданиями доступен по ссылке <a href="#/exam">#/exam</a>.') + '</p>';
      return h + renderGameBattleLeaderboard();
    }
    var b = state.battle;
    if (b.finished) {
      var result = '<div class="game-view-head"><a class="btn btn-small" href="#/game">← ' + locText('All modes', 'Все режимы') + '</a><h3>🏁 ' + locText('Battle finished', 'Битва завершена') + '</h3></div>';
      result += '<div class="box box-success"><b>' + getGameBattleRank(b.score) + '</b><br>' + locText('Score: <b>', 'Счёт: <b>') + b.score + '</b> · ' + locText('best streak: <b>', 'лучшая серия: <b>') + b.bestCombo + '</b></div>';
      result += '<button class="btn primary" data-game-action="battle-start">↻ ' + locText('Another battle', 'Ещё битва') + '</button>';
      return result + renderGameBattleLeaderboard();
    }
    var item = b.questions[b.index];
    var q = item.q;
    var lq = locQuiz(findLesson(item.lessonId), item.qi, q);
    var h = '<div class="game-view-head"><a class="btn btn-small" href="#/game">← ' + locText('Exit', 'Выйти') + '</a><h3>⚔️ ' + locText('Question ', 'Вопрос ') + (b.index + 1) + locText(' of ', ' из ') + b.questions.length + '</h3></div>';
    h += '<div class="game-battle-status"><span id="battle-timer">⏱ ' + b.timeLeft + locText(' s', ' с') + '</span><span>' + locText('Score: <b>', 'Счёт: <b>') + b.score + '</b></span><span>' + locText('Combo: <b>', 'Комбо: <b>') + b.combo + '</b></span></div>';
    h += '<div class="game-question"><b>' + escHtml(lq.q) + '</b><small>' + locText('Lesson: ', 'Урок: ') + escHtml(item.lessonId) + '</small></div><div class="game-battle-options">';
    q.options.forEach(function (option, oi) {
      var cls = 'game-battle-option';
      if (b.answered && oi === q.answer) cls += ' correct';
      if (b.answered && b.feedback && oi === b.feedback.selected && oi !== q.answer) cls += ' wrong';
      h += '<button type="button" class="' + cls + '" data-game-action="battle-answer" data-option="' + oi + '"' + (b.answered ? ' disabled' : '') + '>' + escHtml(option) + '</button>';
    });
    h += '</div>';
    if (b.answered && b.feedback) {
      h += '<div class="box ' + (b.feedback.correct ? 'box-success' : 'box-warn') + '">' +
        (b.feedback.timeout ? '⏰ ' + locText("Time's up. ", 'Время вышло. ') : b.feedback.correct ? '✅ ' + locText('Correct! +', 'Верно! +') + b.feedback.points + locText(' points. ', ' очков. ') : '❌ ' + locText('Wrong. Streak reset. ', 'Неверно. Серия сброшена. ')) +
        (!b.feedback.correct ? locText('Correct answer: <b>', 'Правильный ответ: <b>') + escHtml(lq.options[q.answer]) + '</b>. ' : '') + escHtml(lq.explain) + '</div>';
      h += '<button class="btn primary" data-game-action="battle-next">' + (b.index === b.questions.length - 1 ? locText('Finish the battle', 'Завершить битву') : locText('Next question →', 'Следующий вопрос →')) + '</button>';
    }
    return h;
  }

  function renderGameBadges() {
    var badges = getGameBadgeDefinitions();
    var h = '<h3>🏅 ' + locText('Badge collection', 'Коллекция значков') + '</h3><div class="game-badge-grid">';
    badges.forEach(function (badge) {
      var earned = !!state.game.badges[badge.id];
      h += '<div class="game-badge ' + (earned ? 'earned' : 'locked') + '"><b>' + (earned ? '🏅' : '🔒') + ' ' + escHtml(badge.title) + '</b><small>' + escHtml(badge.description) + '</small></div>';
    });
    return h + '</div>';
  }

  function renderGameHub() {
    var level = getGameLevel();
    var solvedBugs = GAME_BUGS.filter(function (bug) { return gameChallengeCompleted('bug', bug.id); }).length;
    var solvedMissions = GAME_MISSIONS.filter(function (mission) { return gameChallengeCompleted('mission', mission.id); }).length;
    var h = '<div class="game-summary">' +
      '<div class="stat-card"><span>XP</span><b>' + state.game.xp + '</b></div>' +
      '<div class="stat-card"><span>' + locText('Stars', 'Звёзды') + '</span><b>' + getGameStars() + ' / ' + getGameStarsTotal() + '</b></div>' +
      '<div class="stat-card"><span>' + locText('Level', 'Уровень') + '</span><b>' + level.level + ' · ' + level.title + '</b></div>' +
      '<div class="stat-card"><span>' + locText('Badges', 'Значки') + '</span><b>' + Object.keys(state.game.badges).length + '</b></div></div>';
    h += '<p>' + locText('Pick a mode. XP, stars, ratings and badges are saved in this browser; regular lessons and the sandbox stay available.', 'Выбирайте режим. XP, звёзды, рейтинги и значки сохраняются в этом браузере; обычные уроки и песочница остаются доступны.') + '</p><div class="game-grid">';
    h += '<div class="game-card"><h3>🗺️ ' + locText('SQL expedition', 'SQL-экспедиция') + '</h3><p>' + locText('A map of ', 'Карта из ') + regularLessons().length + locText(' lessons. A solved task — 20 XP and a star, a perfect quiz — 15 XP and a star. The next level unlocks once all tasks of the previous lesson are done.', ' уроков. Задание — 20 XP и звезда, идеальный квиз — 15 XP и звезда. Следующий уровень открывается после завершения всех заданий предыдущего урока.') + '</p><a class="btn primary" href="#/game/expedition">' + locText('Open the map', 'Открыть карту') + '</a></div>';
    h += '<div class="game-card"><h3>⚔️ ' + locText('SQL battle with combos', 'SQL-битва с комбо') + '</h3><p>' + locText('Timer, correct-answer streaks, points and a local leaderboard. Best score: <b>', 'Таймер, серия правильных ответов, очки и локальный рейтинг. Лучший счёт: <b>') + state.game.battle.bestScore + '</b>. ' + locText('Questions come from quizzes and the express test.', 'Вопросы взяты из квизов и экспресс-теста.') + '</p><a class="btn primary" href="#/game/battle">' + locText('Enter battle', 'В битву') + '</a></div>';
    h += '<div class="game-card"><h3>🐞 ' + locText('Bug hunt', 'Баг-охота') + '</h3><p>' + locText('Fix SQL with WHERE, JOIN, NULL and GROUP BY errors. Every fixed bug earns a badge. Solved: <b>', 'Исправьте SQL с ошибками WHERE, JOIN, NULL и GROUP BY. За каждый исправленный баг получите значок. Решено: <b>') + solvedBugs + '/' + GAME_BUGS.length + '</b>.</p><a class="btn primary" href="#/game/bugs">' + locText('Hunt bugs', 'Искать баги') + '</a></div>';
    h += '<div class="game-card"><h3>📅 ' + locText('Daily challenges', 'Ежедневные челленджи') + '</h3><p>' + locText('One SQL task a day, day streaks and badges for lessons, quizzes and interview prep. Current streak: <b>', 'Одна SQL-задача в день, серия дней и значки за уроки, квизы и подготовку к собеседованию. Текущая серия: <b>') + getCurrentDailyStreak() + '</b>.</p><a class="btn primary" href="#/game/daily">' + locText('Open the challenge', 'Открыть челлендж') + '</a></div>';
    h += '<div class="game-card"><h3>🧭 ' + locText('Sandbox missions', 'Песочница-миссии') + '</h3><p>' + locText('Concrete goals on the Academy database, including customers without orders and revenue. Hint −200 rating, solution −400. Done: <b>', 'Конкретные цели для базы «Академия», включая клиентов без заказов и выручку. Подсказка −200 рейтинга, решение −400. Выполнено: <b>') + solvedMissions + '/' + GAME_MISSIONS.length + '</b>.</p><a class="btn primary" href="#/game/missions">' + locText('Open missions', 'Открыть миссии') + '</a></div>';
    h += '</div>' + renderGameBadges();
    return h;
  }

  function renderGameExpedition() {
    var lessons = regularLessons();
    var h = '<div class="game-view-head"><a class="btn btn-small" href="#/game">← ' + locText('All modes', 'Все режимы') + '</a><h3>🗺️ ' + locText('SQL expedition', 'SQL-экспедиция') + '</h3></div>';
    h += '<p>' + locText('★ task solved · ★ quiz aced with no mistakes (if there is a quiz). To unlock the next level, finish all tasks of the current lesson.', '★ задание решено · ★ квиз пройден без ошибок (если квиз есть). Для открытия следующего уровня завершите все задания текущего урока.') + '</p>';
    h += '<div class="game-level-list">';
    lessons.forEach(function (L, index) {
      var unlocked = isGameLevelUnlocked(index);
      var g = state.game.expedition[L.id] || {};
      var stars = (L.task && g.task ? 1 : 0) + (g.quiz ? 1 : 0);
      var starTotal = (L.task ? 1 : 0) + (L.quiz && L.quiz.length ? 1 : 0);
      var starText = '★★'.slice(0, stars) + '☆☆'.slice(0, Math.max(0, starTotal - stars));
      h += '<div class="game-level ' + (unlocked ? '' : 'locked') + '"><div class="game-level-num">' + L.num + '</div><div class="game-level-info"><b>' + escHtml(lessonTitle(L)) + '</b><small>' + (unlocked ? (g.task ? locText('Task completed', 'Задание пройдено') : locText('Level open', 'Уровень открыт')) : '🔒 ' + locText('First finish all tasks of the previous lesson', 'Сначала завершите все задания предыдущего урока')) + '</small></div><div class="game-stars" title="' + locText('Stars', 'Звёзды') + '">' + starText + '</div>';
      if (unlocked) h += '<a class="btn btn-small" href="#/lesson/' + L.id + '">' + locText('Open', 'Открыть') + '</a>';
      else h += '<span class="game-lock">🔒</span>';
      h += '</div>';
    });
    return h + '</div>';
  }

  function renderGameBugs() {
    var selected = state.selectedBug || (GAME_BUGS.find(function (bug) { return !gameChallengeCompleted('bug', bug.id); }) || GAME_BUGS[0]).id;
    if (!getGameChallenge('bug', selected)) selected = GAME_BUGS[0].id;
    state.selectedBug = selected;
    var h = '<div class="game-view-head"><a class="btn btn-small" href="#/game">← ' + locText('All modes', 'Все режимы') + '</a><h3>🐞 ' + locText('Bug hunt', 'Баг-охота') + '</h3></div><div class="game-choice-list">';
    GAME_BUGS.forEach(function (bug) {
      h += '<button type="button" class="btn btn-small" data-game-action="challenge-select" data-type="bug" data-id="' + bug.id + '">' + (gameChallengeCompleted('bug', bug.id) ? '✅ ' : '') + escHtml(locGameField('bug', bug, 'title', bug.title)) + '</button>';
    });
    h += '</div>';
    return h + renderGameChallenge('bug', getGameChallenge('bug', selected));
  }

  function renderGameDaily() {
    var today = getGameDateKey();
    var meta = state.game.dailyMeta;
    var h = '<div class="game-view-head"><a class="btn btn-small" href="#/game">← ' + locText('All modes', 'Все режимы') + '</a><h3>📅 ' + locText('Daily challenge', 'Ежедневный челлендж') + '</h3></div>';
    h += '<div class="game-summary"><div class="stat-card"><span>' + locText('Date', 'Дата') + '</span><b>' + today + '</b></div><div class="stat-card"><span>' + locText('Streak', 'Серия') + '</span><b>' + getCurrentDailyStreak() + locText(' d.', ' дн.') + '</b></div><div class="stat-card"><span>' + locText('Best streak', 'Лучшая серия') + '</span><b>' + meta.bestStreak + locText(' d.', ' дн.') + '</b></div></div>';
    h += '<p>' + locText('One task a day. Re-solving does not award XP twice; skipping a day resets the current streak. Badges for lessons, quizzes and interview prep are collected below.', 'Одна задача в день. Повторное решение не начисляет XP второй раз; пропуск дня обнуляет текущую серию. Значки за уроки, квизы и собеседование собраны ниже.') + '</p>';
    h += renderGameChallenge('daily', getGameChallenge('daily', today));
    return h + renderGameBadges();
  }

  function renderGameMissions() {
    var selected = state.selectedMission || GAME_MISSIONS[0].id;
    if (!getGameChallenge('mission', selected)) selected = GAME_MISSIONS[0].id;
    state.selectedMission = selected;
    var h = '<div class="game-view-head"><a class="btn btn-small" href="#/game">← ' + locText('All modes', 'Все режимы') + '</a><h3>🧭 ' + locText('Sandbox missions', 'Песочница-миссии') + '</h3></div>';
    h += '<p>' + locText('The “Academy” database. Rating starts at 1000: hint −200, solution −400, each mistake −50. The best result is saved.', 'База «Академия». Рейтинг начинается с 1000: подсказка −200, решение −400, каждая ошибка −50. Лучший результат сохраняется.') + '</p><div class="game-choice-list">';
    GAME_MISSIONS.forEach(function (mission) {
      var cs = getGameChallengeState('mission', mission.id);
      h += '<button type="button" class="btn btn-small" data-game-action="challenge-select" data-type="mission" data-id="' + mission.id + '">' + (cs.completed ? '✅ ' : '') + escHtml(locGameField('mission', mission, 'title', mission.title)) + (cs.bestScore ? ' · ' + cs.bestScore : '') + '</button>';
    });
    h += '</div><a class="btn" href="#/sandbox">' + locText('Open the regular sandbox', 'Открыть обычную песочницу') + '</a>';
    return h + renderGameChallenge('mission', getGameChallenge('mission', selected));
  }

  function renderGame(view) {
    var views = ['hub', 'expedition', 'battle', 'bugs', 'daily', 'missions'];
    state.page = 'game';
    state.lessonId = null;
    state.gameView = views.indexOf(view) >= 0 ? view : 'hub';
    activateDatabase('academy');
    syncGameProgress();
    syncGameBadges();
    saveGameState();
    var titles = {
      hub: ['🎮 ' + locText('Game center', 'Игровой центр'), locText('Five practice modes for SQL', 'Пять режимов для практики SQL')],
      expedition: ['🗺️ ' + locText('SQL expedition', 'SQL-экспедиция'), locText('Lesson map, XP and stars', 'Карта уроков, XP и звёзды')],
      battle: ['⚔️ ' + locText('SQL battle with combos', 'SQL-битва с комбо'), locText('Timer, streaks and a local leaderboard', 'Таймер, серии и локальный рейтинг')],
      bugs: ['🐞 ' + locText('Bug hunt', 'Баг-охота'), locText('Find and fix SQL errors', 'Найдите и исправьте ошибки в SQL')],
      daily: ['📅 ' + locText('Daily challenges', 'Ежедневные челленджи'), locText('One task every day', 'Одна задача каждый день')],
      missions: ['🧭 ' + locText('Sandbox missions', 'Песочница-миссии'), locText('Goals on the Academy database', 'Цели на базе «Академия»')]
    };
    var title = titles[state.gameView];
    var h = '<div class="lesson-head"><div class="lesson-badge">🎮</div><div class="lesson-titles"><h2>' + title[0] + '</h2><p class="sub">' + title[1] + '</p></div></div><article class="theory game-page">';
    if (state.gameView === 'expedition') h += renderGameExpedition();
    else if (state.gameView === 'battle') h += renderGameBattle();
    else if (state.gameView === 'bugs') h += renderGameBugs();
    else if (state.gameView === 'daily') h += renderGameDaily();
    else if (state.gameView === 'missions') h += renderGameMissions();
    else h += renderGameHub();
    h += '</article>';
    setContent(h);
    bindGameInputs();
  }

  function handleGameAction(button) {
    var action = button.getAttribute('data-game-action');
    var type = button.getAttribute('data-type');
    var id = button.getAttribute('data-id');
    if (action === 'battle-start') { startGameBattle(); return; }
    if (action === 'battle-answer') { answerGameBattle(Number(button.getAttribute('data-option'))); return; }
    if (action === 'battle-next') { nextGameBattle(); return; }
    if (action && action.indexOf('challenge-') === 0) handleGameChallengeAction(action, type, id);
  }

  function markInterviewAnswer(number) {
    number = Number(number);
    if (!number || number < 1 || number > 21) return;
    if (!state.game.interviewRead[number]) {
      state.game.interviewRead[number] = true;
      awardGame('interview-' + number, 5);
      syncGameBadges();
      saveGameState();
      renderSidebar();
    }
  }

  /* ---------- квиз ---------- */
  function renderQuiz(L) {
    if (!L.quiz || !L.quiz.length) return '';
    if (!state.progress.quiz[L.id]) state.progress.quiz[L.id] = { ans: {} };
    var st = state.progress.quiz[L.id];
    var h = '<h3 class="sec">🧠 ' + locText('Check yourself', 'Проверь себя') + '</h3><div class="quiz">';
    L.quiz.forEach(function (q0, qi) {
      var q = locQuiz(L, qi, q0);
      h += '<div class="q" data-q="' + qi + '"><div class="q-text">' + (qi + 1) + '. ' + escHtml(q.q) + '</div><div class="options">';
      q.options.forEach(function (opt, oi) {
        var cls = 'opt';
        if (st.ans[qi] !== undefined) {
          if (oi === q.answer) cls += ' correct';
          else if (oi === st.ans[qi]) cls += ' wrong';
        }
        h += '<button class="' + cls + '" data-o="' + oi + '"' + (st.ans[qi] !== undefined ? ' disabled' : '') + '>' + escHtml(opt) + '</button>';
      });
      h += '</div>';
      if (st.ans[qi] !== undefined) {
        var good = st.ans[qi] === q.answer;
        h += '<div class="explain ' + (good ? 'ok' : 'bad') + '">' +
          (good ? '✅ ' + locText('Correct! ', 'Верно! ') : '❌ ' + locText('Correct answer: <b>', 'Верный ответ: <b>') + escHtml(q.options[q.answer]) + '</b>. ') +
          escHtml(q.explain) + '</div>';
      }
      h += '</div>';
    });
    var answered = Object.keys(st.ans).length;
    var score = Object.keys(st.ans).filter(function (k) { return st.ans[k] === L.quiz[k].answer; }).length;
    h += '<div class="quiz-score">' + locText('Answered ', 'Отвечено ') + answered + locText(' of ', ' из ') + L.quiz.length + ' · ' + locText('correct: <b>', 'правильных: <b>') + score + '</b>' +
      (score === L.quiz.length ? locText(' — great job! 🎉', ' — отлично! 🎉') : '') + '</div></div>';
    saveProgress();
    return h;
  }

  /* ---------- блок заданий урока ---------- */
  function renderTaskBlock(L) {
    var tasks = getLessonTasks(L);
    if (!tasks.length) return '';
    var sequence = tasks.length > 1;
    var index = getCurrentTaskIndex(L);
    var task = tasks[index];
    var key = getTaskStateKey(L, index);
    var h = '<h3 class="sec">🎯 ' + locText('Graded task', 'Задание с проверкой') + '</h3>';

    if (sequence && isLessonDone(L)) {
      h += '<div class="task task-sequence-complete"><div class="box box-success"><b>✅ ' + locText('All ', 'Все ') + tasks.length +
        locText(' tasks completed!', ' заданий пройдены!') + '</b><br>' + locText('Lesson sequence ', 'Последовательность урока ') + '«' + escHtml(lessonTitle(L)) + '» ' + locText('finished.', 'завершена.') + '</div>' +
        '<button type="button" class="btn" data-task-restart="' + L.id + '">↻ ' + locText('Restart the sequence', 'Пройти последовательность заново') + '</button></div>';
      return h;
    }

    if (sequence) {
      var solved = tasks.filter(function (item, taskIndex) { return isTaskDone(L, taskIndex); }).length;
      h += '<div class="task-sequence-progress"><b>' + locText('Step ', 'Шаг ') + (index + 1) + locText(' of ', ' из ') + tasks.length +
        '</b><span>' + locText('Completed: ', 'Пройдено: ') + solved + ' / ' + tasks.length + '</span></div>';
      if (task.title) h += '<div class="task-sequence-title">' + escHtml(locTaskTitle(L, index, task)) + '</div>';
    }

    h += '<div class="task" data-task-index="' + index + '"><div class="task-intro">' + locTaskIntro(L, index, task) + '</div>' +
      '<textarea id="task-input" data-task-index="' + index + '" spellcheck="false" placeholder="' + locText('Write your SQL query here...', 'Напиши SQL-запрос здесь...') + '"></textarea>' +
      '<div class="task-btns">' +
      '<button class="btn primary" id="btn-check">✔ ' + locText('Check', 'Проверить') + '</button>' +
      '<button class="btn" id="btn-hint">💡 ' + locText('Hint', 'Подсказка') + '</button>' +
      '<button class="btn" id="btn-solution">👀 ' + locText('Solution', 'Решение') + '</button></div>';
    if (state.hintShown[key]) h += '<div class="box box-hint">💡 ' + escHtml(locTaskHint(L, index, task)) + '</div>';
    if (state.solutionShown[key]) h += '<div class="box box-solution"><b>' + locText('Reference solution:', 'Эталонное решение:') + '</b><pre class="sql"><code>' + highlightSql(task.solution) + '</code></pre></div>';
    h += '<div id="task-result">' + (state.taskResult[key] || '') + '</div></div>';
    return h;
  }

  /* ---------- урок ---------- */
  function renderLesson(id) {
    var L = findLesson(id);
    if (!L) { location.hash = '#/lesson/l1'; return; }
    state.page = 'lesson';
    state.lessonId = id;
    activateDatabase(L.database || 'academy');
    if (L.type === 'stats') { renderStats(); return; }

    var printButton = (L.type === 'cheat' || L.type === 'interview') ?
      '<button type="button" class="btn print-btn" data-print>🖨 ' + locText('Print / PDF', 'Печать / PDF') + '</button>' : '';
    var h = '<div class="lesson-head"><div class="lesson-badge n' + (typeof L.num === 'number' ? L.num : 'x') + '">' + L.num + '</div>' +
      '<div class="lesson-titles"><h2>' + escHtml(lessonTitle(L)) + '</h2><p class="sub">' + escHtml(lessonSubtitle(L)) +
      (TIMES[L.id] ? ' <span class="time-chip">⏱ ~' + TIMES[L.id].replace('мин', locText('min', 'мин')) + '</span>' : '') + '</p></div>' + printButton + '</div>';
    h += '<article class="theory">' + locTheory(L) + '</article>';

    if (L.examples && L.examples.length) {
      h += '<h3 class="sec">💻 ' + locText('Examples — run them and see the result', 'Примеры — запусти и посмотри результат') + '</h3>';
      L.examples.forEach(function (ex, i) {
        h += '<div class="ex"><div class="ex-head"><span class="ex-title">' + escHtml(exampleTitle(L, i, ex)) + '</span>' +
          '<button class="btn btn-run" data-ex="' + i + '">▶ ' + locText('Run', 'Запустить') + '</button></div>' +
          '<pre class="sql"><code>' + highlightSql(ex.sql) + '</code></pre>' +
          '<div class="ex-result" id="exr-' + i + '"></div></div>';
      });
    }

    h += renderTaskBlock(L);

    h += renderQuiz(L);

    var navLessons = regularLessons().concat(LESSONS.filter(function (item) {
      return item.type && item.type !== 'stats';
    }));
    var idx = navLessons.indexOf(L);
    h += '<div class="lesson-nav">' +
      (idx > 0 ? '<a class="btn nav-btn" href="#/lesson/' + navLessons[idx - 1].id + '">← ' + escHtml(lessonTitle(navLessons[idx - 1])) + '</a>' : '<span></span>') +
      (idx < navLessons.length - 1 ? '<a class="btn nav-btn primary" href="#/lesson/' + navLessons[idx + 1].id + '">' + escHtml(lessonTitle(navLessons[idx + 1])) + ' →</a>' : '<span></span>') +
      '</div>';

    setContent(h);
    if (L.id === 'interview') {
      var interviewAnswers = document.querySelectorAll('#content details');
      Array.prototype.forEach.call(interviewAnswers, function (details, index) {
        details.setAttribute('data-interview-answer', String(index + 1));
      });
    }
    var ta = document.getElementById('task-input');
    if (ta) {
      var taskIndex = getCurrentTaskIndex(L);
      var currentTask = getLessonTasks(L)[taskIndex];
      var taskKey = getTaskStateKey(L, taskIndex);
      ta.value = state.drafts[taskKey] !== undefined ? state.drafts[taskKey] : locTaskStarter(L, taskIndex, currentTask);
      ta.addEventListener('input', function () { state.drafts[taskKey] = ta.value; });
      ta.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); checkTask(L); }
      });
    }
  }

  /* ---------- проверка задания ---------- */
  function rowKey(r) {
    return r.map(function (c) {
      if (c === null || c === undefined) return 'NULL';
      if (typeof c === 'number') return 'N:' + c;
      return 'S:' + String(c);
    }).join('');
  }

  function normalizeColumnName(name) {
    return String(name).trim().toLowerCase();
  }

  function columnsMatch(userColumns, expectedColumns) {
    if (userColumns.length !== expectedColumns.length) return false;
    for (var i = 0; i < userColumns.length; i++) {
      if (normalizeColumnName(userColumns[i]) !== normalizeColumnName(expectedColumns[i])) return false;
    }
    return true;
  }

  function formatColumns(columns) {
    return '[' + columns.map(function (name) {
      return escHtml(String(name).trim());
    }).join(', ') + ']';
  }

  function rowText(row) {
    return row.map(function (value) {
      if (value === null || value === undefined) return 'NULL';
      return String(value);
    }).join(' | ');
  }

  function countRows(rows) {
    var counts = {}, examples = {};
    rows.forEach(function (row) {
      var key = rowKey(row);
      counts[key] = (counts[key] || 0) + 1;
      if (!examples[key]) examples[key] = row;
    });
    return { counts: counts, examples: examples };
  }

  function rowDifferences(userRows, expectedRows) {
    var user = countRows(userRows);
    var expected = countRows(expectedRows);
    var missingCount = 0, extraCount = 0;
    var missingExample = '', extraExample = '';
    Object.keys(expected.counts).forEach(function (key) {
      var diff = expected.counts[key] - (user.counts[key] || 0);
      if (diff > 0) {
        missingCount += diff;
        if (!missingExample) missingExample = rowText(expected.examples[key]);
      }
    });
    Object.keys(user.counts).forEach(function (key) {
      var diff = user.counts[key] - (expected.counts[key] || 0);
      if (diff > 0) {
        extraCount += diff;
        if (!extraExample) extraExample = rowText(user.examples[key]);
      }
    });
    var html = '';
    if (missingCount) {
      html += '<div>' + locText('Missing rows: ', 'Не хватает строк: ') + missingCount + ' (' + locText('example: ', 'пример: ') + escHtml(missingExample) + ')</div>';
    }
    if (extraCount) {
      html += '<div>' + locText('Extra rows: ', 'Лишние строки: ') + extraCount + ' (' + locText('example: ', 'пример: ') + escHtml(extraExample) + ')</div>';
    }
    return { missing: missingCount, extra: extraCount, html: html };
  }

  function renderTaskComparison(user, expected) {
    return '<div class="cmp"><div class="cmp-col"><h4>' + locText('Your result — ', 'Твой результат — ') + user.rows.length + locText(' rows', ' строк') + '</h4>' +
      renderResult(user, { chart: false, max: 15 }) + '</div>' +
      '<div class="cmp-col"><h4>' + locText('Reference — ', 'Эталон — ') + expected.rows.length + locText(' rows', ' строк') + '</h4>' +
      renderResult(expected, { chart: false, max: 15 }) + '</div></div>';
  }

  function compareTaskResult(user, task) {
    var expected = runSql(task.solution);
    var differences = rowDifferences(user.rows, expected.rows);
    var rowsMatch = differences.missing === 0 && differences.extra === 0;
    var orderMismatch = false;
    if (rowsMatch && task.ordered) {
      orderMismatch = !user.rows.every(function (row, i) {
        return rowKey(row) === rowKey(expected.rows[i]);
      });
      rowsMatch = !orderMismatch;
    }
    var columnsOkay = !task.checkColumns || columnsMatch(user.columns, expected.columns);
    return {
      ok: rowsMatch && columnsOkay,
      rowsMatch: rowsMatch,
      columnsOkay: columnsOkay,
      orderMismatch: orderMismatch,
      differences: differences,
      expected: expected
    };
  }

  function checkTask(L) {
    activateDatabase(L.database || 'academy');
    var ta = document.getElementById('task-input');
    var box = document.getElementById('task-result');
    if (!ta || !box) return;
    var tasks = getLessonTasks(L);
    var index = getDisplayedTaskIndex(L);
    var task = tasks[index];
    if (!task) return;
    var stateKey = getTaskStateKey(L, index);
    var progressKey = getTaskProgressKey(L, index);
    if (!state.progress.taskItems || typeof state.progress.taskItems !== 'object' ||
        Array.isArray(state.progress.taskItems)) state.progress.taskItems = {};
    if (!state.progress.attempts || typeof state.progress.attempts !== 'object' ||
        Array.isArray(state.progress.attempts)) state.progress.attempts = {};
    state.progress.attempts[stateKey] = (state.progress.attempts[stateKey] || 0) + 1;
    saveProgress();

    var user = runSql(ta.value);
    if (!user.ok) {
      box.innerHTML = '<div class="box box-error"><b>' + locText('Query error:', 'Ошибка в запросе:') + '</b> ' + escHtml(user.error) + '</div>';
      state.taskResult[stateKey] = box.innerHTML;
      return;
    }
    if (!user.columns.length) {
      box.innerHTML = '<div class="box box-error">' + locText('A SELECT returning rows is required — the query returned nothing.', 'Нужен SELECT, который возвращает строки — сейчас запрос ничего не вернул.') + '</div>';
      state.taskResult[stateKey] = box.innerHTML;
      return;
    }
    var comparison = compareTaskResult(user, task);
    var exp = comparison.expected;
    var differences = comparison.differences;
    var rowsMatch = comparison.rowsMatch;
    var orderMismatch = comparison.orderMismatch;
    var columnsOkay = comparison.columnsOkay;

    if (comparison.ok) {
      var completedNow = new Date().toISOString();
      if (!state.progress.startedAt) state.progress.startedAt = completedNow;
      state.progress.taskItems[progressKey] = true;
      var lessonDone = isLessonDone(L);
      state.progress.tasks[L.id] = lessonDone;
      if (!state.progress.completedAt) state.progress.completedAt = {};
      if (lessonDone) {
        if (!state.progress.completedAt[L.id]) state.progress.completedAt[L.id] = completedNow;
      } else if (tasks.length > 1) {
        delete state.progress.completedAt[L.id];
      }
      saveProgress();
      syncGameProgress();
      syncGameBadges();
      saveGameState();
      var next = getNextLesson(L);
      var nextLink = '';
      if (!lessonDone && index + 1 < tasks.length) {
        nextLink = '<div class="task-next"><button type="button" class="btn primary next-lesson-link" data-task-next="' + L.id +
          '">' + locText('Next task →', 'Следующее задание →') + '</button></div>';
      } else if (lessonDone && next) {
        nextLink = '<div class="task-next"><a class="btn primary next-lesson-link" href="#/lesson/' + next.id +
          '">' + locText('Next lesson →', 'Следующий урок →') + '</a></div>';
      }
      var progressText = tasks.length > 1 ?
        ' ' + locText('Task ', 'Задание ') + (index + 1) + locText(' of ', ' из ') + tasks.length + locText(' completed.', ' пройдено.') :
        ' ' + locText('You can close the lesson and move on.', 'Можно закрывать урок и двигаться дальше.');
      box.innerHTML = '<div class="box box-success"><b>✅ ' + locText('Excellent, correct!', 'Отлично, верно!') + '</b> ' + locText('The result matches the reference — ', 'Результат совпал с эталоном — ') + exp.rows.length + locText(' rows', ' строк') +
        (task.ordered ? locText(', and the order is correct too.', ', порядок тоже соблюдён.') : '.') + progressText + nextLink + '</div>' +
        renderResult(exp, { chart: false });
      renderSidebar();
    } else if (rowsMatch && task.checkColumns && !columnsOkay) {
      box.innerHTML = '<div class="box box-warn">' + locText('The data is right, but the column names differ: yours are ', 'Данные верные, но столбцы названы иначе: у тебя ') +
        formatColumns(user.columns) + locText(', expected ', ', нужно ') + formatColumns(exp.columns) + '.</div>' +
        renderTaskComparison(user, exp);
    } else {
      var details = differences.html;
      if (orderMismatch) details += '<div>' + locText('Row order does not match — do you need ORDER BY?', 'Порядок строк не совпадает — нужен ORDER BY?') + '</div>';
      box.innerHTML = '<div class="box box-warn">' + details + '</div>' + renderTaskComparison(user, exp);
    }
    state.taskResult[stateKey] = box.innerHTML;
  }

  /* ---------- экзамен ---------- */
  function formatExamTime(seconds) {
    seconds = Math.max(0, Math.floor(seconds || 0));
    var minutes = Math.floor(seconds / 60);
    var rest = seconds % 60;
    return (minutes < 10 ? '0' : '') + minutes + ':' + (rest < 10 ? '0' : '') + rest;
  }

  function shuffledExamLessons() {
    var lessons = regularLessons().filter(function (L) {
      return !!L.task && /^l(?:[1-9]|10)$/.test(L.id);
    });
    for (var i = lessons.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = lessons[i];
      lessons[i] = lessons[j];
      lessons[j] = tmp;
    }
    return lessons;
  }

  function stopExamTimer() {
    if (examTimer !== null) {
      clearInterval(examTimer);
      examTimer = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    examTimer = setInterval(tickExam, 1000);
  }

  function tickExam() {
    var exam = state.exam;
    if (!exam || !exam.active || exam.finished) return;
    var elapsed = Math.max(0, Math.floor((Date.now() - exam.startedAt) / 1000));
    exam.remaining = Math.max(0, EXAM_DURATION - elapsed);
    if (exam.remaining <= 0) {
      finishExam(true);
      return;
    }
    updateExamTimer();
  }

  function updateExamTimer() {
    var timer = document.getElementById('exam-timer');
    if (timer && state.exam) timer.textContent = formatExamTime(state.exam.remaining);
  }

  function currentExamItem() {
    if (!state.exam || !state.exam.items) return null;
    return state.exam.items[state.exam.index] || null;
  }

  function syncExamDraft() {
    var item = currentExamItem();
    var ta = document.getElementById('exam-input');
    if (item && ta) item.draft = ta.value;
  }

  function examIntro(L) {
    return locTaskIntro(L, 0, L.task).replace(/<small[^>]*>\s*(Подсказка:|Hint:)[\s\S]*?<\/small>/gi, '');
  }

  function renderExamStart() {
    state.page = 'exam';
    state.lessonId = null;
    var h = '<div class="lesson-head"><div class="lesson-badge nx">⏱</div>' +
      '<div class="lesson-titles"><h2>' + locText('Exam', 'Экзамен') + '</h2><p class="sub">' + locText('10 SQL tasks · 45 minutes', '10 SQL-заданий · 45 минут') + '</p></div></div>';
    h += '<article class="theory exam-start"><h3>' + locText('Rules', 'Правила') + '</h3><ul>' +
      '<li>' + locText('10 tasks from lessons l1–l10 in random order;', '10 заданий из уроков l1–l10 в случайном порядке;') + '</li>' +
      '<li>' + locText('45 minutes for the whole exam;', '45 минут на весь экзамен;') + '</li>' +
      '<li>' + locText('hints and solutions are unavailable;', 'подсказки и решения недоступны;') + '</li>' +
      '<li>' + locText('a task can be skipped and revisited later.', 'задание можно пропустить и вернуться к нему позже.') + '</li></ul>' +
      '<button type="button" class="btn primary" data-exam-action="start">' + locText('Start', 'Начать') + '</button></article>';
    setContent(h);
  }

  function renderExamTask() {
    var exam = state.exam;
    if (!exam || exam.finished) { renderExamStart(); return; }
    state.page = 'exam';
    state.lessonId = null;
    activateDatabase('academy');
    var item = currentExamItem();
    var L = findLesson(item.lessonId);
    var h = '<div class="lesson-head exam-head"><div class="lesson-badge nx">⏱</div>' +
      '<div class="lesson-titles"><h2>' + locText('Exam', 'Экзамен') + '</h2><p class="sub">' + locText('Task ', 'Задание ') + (exam.index + 1) + locText(' of ', ' из ') + exam.items.length + '</p></div>' +
      '<div class="exam-timer" id="exam-timer">' + formatExamTime(exam.remaining) + '</div></div>';
    h += '<div class="exam-task-nav">' + exam.items.map(function (item, i) {
      var cls = i === exam.index ? 'current' : '';
      if (item.correct) cls += ' correct';
      else if (item.skipped) cls += ' skipped';
      return '<button type="button" class="exam-nav-btn ' + cls + '" data-exam-index="' + i +
        '" aria-label="' + locText('Task ', 'Задание ') + (i + 1) + '">' + (i + 1) + '</button>';
    }).join('') + '</div>';
    h += '<div class="task exam-task"><div class="task-intro">' + examIntro(L) + '</div>' +
      '<textarea id="exam-input" spellcheck="false" placeholder="' + locText('Write your SQL query here...', 'Напиши SQL-запрос здесь...') + '"></textarea>' +
      '<div class="task-btns">' +
      '<button type="button" class="btn primary" data-exam-action="check">' + locText('Check', 'Проверить') + '</button>' +
      '<button type="button" class="btn" data-exam-action="next">' + locText('Next', 'Следующее') + '</button>' +
      '<button type="button" class="btn" data-exam-action="skip">' + locText('Skip', 'Пропустить') + '</button></div>' +
      '<div id="exam-result">' + item.result + '</div></div>';
    setContent(h);
    var ta = document.getElementById('exam-input');
    if (ta) ta.value = item.draft || '';
    updateExamTimer();
  }

  function renderExamResult() {
    var exam = state.exam;
    if (!exam) { renderExamStart(); return; }
    state.page = 'exam';
    state.lessonId = null;
    var score = 0;
    exam.items.forEach(function (item) { if (item.correct) score++; });
    var rows = exam.items.map(function (item) {
      var L = findLesson(item.lessonId);
      return '<li class="' + (item.correct ? 'exam-correct' : 'exam-wrong') + '"><b>' +
        (item.correct ? '✓' : '✗') + '</b> ' + escHtml(lessonTitle(L)) + '</li>';
    }).join('');
    var h = '<div class="lesson-head"><div class="lesson-badge nx">✓</div>' +
      '<div class="lesson-titles"><h2>' + locText('Exam finished', 'Экзамен завершён') + '</h2><p class="sub">' + locText('Final result', 'Итоговый результат') + '</p></div></div>';
    h += '<article class="theory exam-result-page"><h3>' + locText('Correct ', 'Верно ') + score + locText(' of ', ' из ') + exam.items.length + '</h3>' +
      '<p><b>' + locText('Time spent:', 'Затраченное время:') + '</b> ' + formatExamTime(exam.elapsed) + '</p>' +
      '<ol class="exam-result-list">' + rows + '</ol>' +
      '<div class="task-btns"><button type="button" class="btn primary" data-exam-action="retry">' + locText('Take it again', 'Пройти ещё раз') + '</button>' +
      '<a class="btn" href="#/lesson/l1">' + locText('To the lessons', 'К урокам') + '</a></div></article>';
    setContent(h);
  }

  function finishExam(auto) {
    var exam = state.exam;
    if (!exam || exam.finished) return;
    stopExamTimer();
    exam.active = false;
    exam.finished = true;
    var elapsed = auto ? EXAM_DURATION : Math.floor((Date.now() - exam.startedAt) / 1000);
    exam.elapsed = Math.max(0, Math.min(EXAM_DURATION, elapsed));
    exam.remaining = auto ? 0 : Math.max(0, EXAM_DURATION - exam.elapsed);
    var score = 0;
    exam.items.forEach(function (item) { if (item.correct) score++; });
    state.progress.exam = { score: score, total: EXAM_TOTAL, date: new Date().toISOString() };
    saveProgress();
    if (state.page === 'exam') {
      renderExamResult();
      renderSidebar();
    }
  }

  function startExam() {
    stopExamTimer();
    var lessons = shuffledExamLessons();
    state.exam = {
      active: true, finished: false, index: 0,
      items: lessons.map(function (L) {
        return { lessonId: L.id, draft: '', correct: false, skipped: false, checks: 0, result: '' };
      }),
      remaining: EXAM_DURATION, startedAt: Date.now(), elapsed: 0
    };
    state.page = 'exam';
    state.lessonId = null;
    renderExamTask();
    startExamTimer();
    renderSidebar();
  }

  function checkExamTask() {
    var exam = state.exam;
    var item = currentExamItem();
    if (!exam || !exam.active || !item) return;
    activateDatabase('academy');
    syncExamDraft();
    var L = findLesson(item.lessonId);
    var ta = document.getElementById('exam-input');
    if (!ta) return;
    var user = runSql(ta.value);
    item.checks++;
    if (!user.ok) {
      item.result = '<div class="box box-error"><b>' + locText('Query error:', 'Ошибка в запросе:') + '</b> ' + escHtml(user.error) + '</div>';
    } else if (!user.columns.length) {
      item.result = '<div class="box box-error">' + locText('A SELECT returning rows is required.', 'Нужен SELECT, который возвращает строки.') + '</div>';
    } else {
      var comparison = compareTaskResult(user, L.task);
      if (comparison.ok) {
        item.correct = true;
        item.result = '<div class="box box-success"><b>✅ ' + locText('Correct!', 'Верно!') + '</b> ' + locText('Task credited.', 'Задание засчитано.') + '</div>';
      } else if (item.correct) {
        item.result = '<div class="box box-warn">' + locText('This check did not match, but the task is already credited.', 'Эта проверка не совпала, но задание уже засчитано.') + '</div>';
      } else {
        item.result = '<div class="box box-warn">' + locText('Not matching yet. Try again.', 'Пока не совпадает. Попробуй ещё раз.') + '</div>';
      }
    }
    renderExamTask();
  }

  function examNext() {
    var exam = state.exam;
    if (!exam || !exam.active) return;
    syncExamDraft();
    if (exam.index < exam.items.length - 1) {
      exam.index++;
      renderExamTask();
    } else {
      finishExam(false);
    }
  }

  function examSkip() {
    var item = currentExamItem();
    if (!item || !state.exam.active) return;
    syncExamDraft();
    item.skipped = true;
    if (state.exam.items.length > 1) {
      state.exam.index = (state.exam.index + 1) % state.exam.items.length;
    }
    renderExamTask();
  }

  function examGoTo(index) {
    var exam = state.exam;
    if (!exam || !exam.active || index < 0 || index >= exam.items.length) return;
    syncExamDraft();
    exam.index = index;
    renderExamTask();
  }

  function handleExamAction(action) {
    if (action === 'start' || action === 'retry') startExam();
    else if (action === 'check') checkExamTask();
    else if (action === 'next') examNext();
    else if (action === 'skip') examSkip();
  }

  function renderExam() {
    state.page = 'exam';
    state.lessonId = null;
    if (!state.exam) renderExamStart();
    else if (state.exam.finished) renderExamResult();
    else renderExamTask();
  }

  /* ---------- экспресс-тест ---------- */
  function expressQuestionPool() {
    var pool = [];
    regularLessons().forEach(function (L) {
      (L.quiz || []).forEach(function (q, qi) {
        pool.push({ lesson: L, question: q, index: qi });
      });
    });
    return pool;
  }

  function newExpressQuestion() {
    var pool = expressQuestionPool();
    if (!pool.length) return;
    if (!state.express) {
      state.express = { score: 0, answered: 0, number: 0, current: null, selected: null };
    }
    var previous = state.express.current;
    var pick = pool[Math.floor(Math.random() * pool.length)];
    if (previous && pool.length > 1 && pick.question === previous.question) {
      pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    }
    state.express.current = pick;
    state.express.selected = null;
    state.express.number++;
    renderExpress();
  }

  function answerExpressOption(index) {
    var express = state.express;
    if (!express || !express.current || express.selected !== null) return;
    var q = express.current.question;
    if (index < 0 || index >= q.options.length) return;
    express.selected = index;
    express.answered++;
    if (index === q.answer) express.score++;
    renderExpress();
  }

  function renderExpress() {
    state.page = 'express';
    state.lessonId = null;
    if (!state.express) {
      state.express = { score: 0, answered: 0, number: 0, current: null, selected: null };
    }
    if (!state.express.current) {
      newExpressQuestion();
      return;
    }
    var current = state.express.current;
    var q0 = current.question;
    var q = locQuiz(current.lesson, current.index, q0);
    var selected = state.express.selected;
    var h = '<div class="lesson-head"><div class="lesson-badge nx">⚡</div>' +
      '<div class="lesson-titles"><h2>' + locText('Express test', 'Экспресс-тест') + '</h2><p class="sub">' + locText('Question ', 'Вопрос ') + state.express.number + '</p></div></div>';
    h += '<div class="quiz express-card"><div class="q express-question"><div class="q-text">' + escHtml(q.q) + '</div><div class="options">';
    q.options.forEach(function (option, oi) {
      var cls = 'opt express-option';
      if (selected !== null) {
        if (oi === q.answer) cls += ' correct';
        else if (oi === selected) cls += ' wrong';
      }
      h += '<button type="button" class="' + cls + '" data-express-option="' + oi + '"' +
        (selected !== null ? ' disabled' : '') + '>' + escHtml(option) + '</button>';
    });
    h += '</div></div>';
    if (selected !== null) {
      var good = selected === q.answer;
      h += '<div class="explain ' + (good ? 'ok' : 'bad') + '">' +
        (good ? '✅ ' + locText('Correct! ', 'Верно! ') : '❌ ' + locText('Correct answer: <b>', 'Верный ответ: <b>') + escHtml(q.options[q0.answer]) + '</b>. ') +
        escHtml(q.explain) + '</div>';
    }
    h += '<div class="express-score">' + locText('Correct: ', 'Верно: ') + state.express.score + ' · ' + locText('answered: ', 'отвечено: ') + state.express.answered + '</div>';
    h += '<div class="task-btns"><button type="button" class="btn primary" data-express-action="next">' + locText('Next question', 'Следующий вопрос') + '</button></div></div>';
    setContent(h);
  }

  function handleExpressAction(action) {
    if (action === 'next') newExpressQuestion();
  }

  /* ---------- песочница ---------- */
  var TABLES = ['customers', 'orders', 'order_items', 'products', 'employees', 'departments', 'user_events'];
  var STROY_TABLES = ['objects', 'works', 'payments'];

  function sandboxDatabaseInfo(name) {
    name = normalizeDatabase(name);
    if (name === 'stroy') {
      return {
        name: name, label: locText('Construction', 'Стройка'), tables: STROY_TABLES,
        description: locText('3 objects, 9 works and 4 payments — plan vs actual and payments.', '3 объекта, 9 работ и 4 платежа — план/факт и оплаты.'),
        defaultSql: 'SELECT o.name, COUNT(w.id) AS works, COALESCE(SUM(w.fact_amount),0) AS fact_amount\nFROM objects o\nLEFT JOIN works w ON w.object_id = o.id\nGROUP BY o.id, o.name\nORDER BY fact_amount DESC;'
      };
    }
    return {
      name: name, label: locText('Academy', 'Академия'), tables: TABLES,
      description: locText('7 tables — orders, customers, products, employees, events.', '7 таблиц — заказы, клиенты, товары, сотрудники, события.'),
      defaultSql: 'SELECT c.name, COUNT(o.id) AS orders, COALESCE(SUM(o.total),0) AS spent\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id\nORDER BY spent DESC\nLIMIT 10;'
    };
  }

  function sandboxDraftKey(name) {
    return '__sandbox_' + normalizeDatabase(name);
  }

  function setSandboxDraft(value) {
    state.drafts.__sandbox = value;
    state.drafts[sandboxDraftKey(state.activeDatabase)] = value;
  }

  function saveSandboxDraft() {
    var ta = document.getElementById('sandbox-input');
    if (ta) setSandboxDraft(ta.value);
  }

  function switchDatabase(name) {
    name = normalizeDatabase(name);
    if (state.page === 'sandbox') saveSandboxDraft();
    recreateDatabase(name);
    if (state.page === 'sandbox') renderSandbox();
  }

  function renderSandbox() {
    var dbName = normalizeDatabase(state.activeDatabase);
    var info = sandboxDatabaseInfo(dbName);
    state.page = 'sandbox';
    state.lessonId = null;
    var h = '<div class="lesson-head"><div class="lesson-badge nx">▶</div>' +
      '<div class="lesson-titles"><h2>' + locText('Sandbox', 'Песочница') + '</h2><p class="sub">' + locText('Free-form queries against the learning database — try any column', 'Свободный запрос к учебной базе — дергай за любой столбец') + '</p></div></div>';
    h += '<div class="task"><div class="task-intro">' + locText('Active database: <b>', 'Активная база: <b>') + info.label + '</b>. ' + info.description +
      locText(' Type a query and press <b>Run</b> (or Ctrl+Enter).', ' Введи запрос и нажми <b>Выполнить</b> (или Ctrl+Enter).') + '</div>';
    h += '<div class="chips db-switch" aria-label="' + locText('Academy | Construction', 'Академия | Стройка') + '">' +
      '<button type="button" class="chip db-chip' + (dbName === 'academy' ? ' active' : '') + '" data-db="academy" aria-pressed="' + (dbName === 'academy') + '">' + locText('Academy', 'Академия') + '</button>' +
      '<span class="db-divider"> | </span>' +
      '<button type="button" class="chip db-chip' + (dbName === 'stroy' ? ' active' : '') + '" data-db="stroy" aria-pressed="' + (dbName === 'stroy') + '">' + locText('Construction', 'Стройка') + '</button></div>';
    h += '<div class="chips">' + info.tables.map(function (t) {
      return '<button class="chip" data-sql="SELECT * FROM ' + t + ' LIMIT 10;">' + t + '</button>';
    }).join('') + '</div>';
    h += '<textarea id="sandbox-input" spellcheck="false"></textarea>' +
      '<div class="task-btns"><button class="btn primary" id="btn-run-sql">▶ ' + locText('Run', 'Выполнить') + '</button>' +
      '<button class="btn" id="btn-reset-db">♻ ' + locText('Reset database', 'Сбросить базу') + '</button></div>' +
      '<div id="sandbox-result"></div></div>';
    setContent(h);
    var ta = document.getElementById('sandbox-input');
    var draftKey = sandboxDraftKey(dbName);
    ta.value = state.drafts[draftKey] !== undefined ? state.drafts[draftKey] :
      (dbName === 'academy' && state.drafts.__sandbox !== undefined ? state.drafts.__sandbox : info.defaultSql);
    ta.addEventListener('input', function () { setSandboxDraft(ta.value); });
    ta.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runSandbox(); }
    });
  }

  function runSandbox() {
    var ta = document.getElementById('sandbox-input');
    var box = document.getElementById('sandbox-result');
    if (!ta || !box) return;
    box.innerHTML = renderResult(runSql(ta.value), { max: 200 });
  }

  /* ---------- рендер / роутинг ---------- */
  function setContent(html) {
    document.getElementById('content').innerHTML = html;
    window.scrollTo(0, 0);
  }

  function openDetailsForPrint() {
    var items = document.querySelectorAll('details:not([open])');
    Array.prototype.forEach.call(items, function (item) {
      item.setAttribute('data-print-closed', 'true');
      item.open = true;
    });
  }

  function restoreDetailsAfterPrint() {
    var items = document.querySelectorAll('details[data-print-closed]');
    Array.prototype.forEach.call(items, function (item) {
      item.open = false;
      item.removeAttribute('data-print-closed');
    });
  }

  function route() {
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/');
    var gameRoute = parts[0] === 'game';
    var gameView = gameRoute ? (parts[1] || 'hub') : null;
    if (state.battle && !state.battle.finished && (!gameRoute || gameView !== 'battle')) {
      stopGameBattleTimer();
      state.battle = null;
    }
    if (gameRoute) renderGame(gameView);
    else if (parts[0] === 'exam') renderExam();
    else if (parts[0] === 'quick-test' || parts[0] === 'express-test' || parts[0] === 'express') renderExpress();
    else if (parts[0] === 'sandbox') renderSandbox();
    else if (parts[0] === 'lesson' && parts[1]) renderLesson(parts[1]);
    else renderLesson('l1');
    renderSidebar();
  }

  function setNavOpen(open) {
    if (open) document.body.classList.add('nav-open');
    else document.body.classList.remove('nav-open');
    var toggle = document.getElementById('nav-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  /* ---------- события ---------- */
  function bindEvents() {
    var nav = document.getElementById('nav');
    nav.addEventListener('click', function (e) {
      var t = e.target;
      var exportBtn = t.closest ? t.closest('#export-progress') : null;
      if (exportBtn) { exportProgress(); return; }
      var resetBtn = t.closest ? t.closest('#reset-progress') : null;
      if (resetBtn) { resetProgress(); return; }
    });
    nav.addEventListener('change', function (e) {
      if (e.target.id === 'import-progress') importProgress(e.target);
    });
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t.id === 'lang-ru') { if (LANG !== 'ru') setLanguage('ru'); return; }
      if (t.id === 'lang-en') { if (LANG !== 'en') setLanguage('en'); return; }
      if (t.id === 'nav-toggle') {
        setNavOpen(!document.body.classList.contains('nav-open'));
        return;
      }
      var navLink = t.closest ? t.closest('.nav-item, .continue-link, .nav-game-title') : null;
      if (navLink) { setNavOpen(false); return; }
      if (t === document.body && document.body.classList.contains('nav-open')) setNavOpen(false);
    });

    var content = document.getElementById('content');
    content.addEventListener('click', function (e) {
      var t = e.target;
      var L = state.lessonId ? findLesson(state.lessonId) : null;

      var gameAction = t.closest ? t.closest('[data-game-action]') : null;
      if (gameAction) { handleGameAction(gameAction); return; }

      var interviewSummary = t.closest ? t.closest('summary') : null;
      if (interviewSummary) {
        var interviewDetails = interviewSummary.closest('[data-interview-answer]');
        if (interviewDetails && !interviewDetails.open) markInterviewAnswer(interviewDetails.getAttribute('data-interview-answer'));
      }

      var printButton = t.closest ? t.closest('[data-print]') : null;
      if (printButton) { window.print(); return; }

      var examAction = t.closest ? t.closest('[data-exam-action]') : null;
      if (examAction) { handleExamAction(examAction.getAttribute('data-exam-action')); return; }
      var examIndex = t.closest ? t.closest('[data-exam-index]') : null;
      if (examIndex) { examGoTo(+examIndex.getAttribute('data-exam-index')); return; }
      var expressAction = t.closest ? t.closest('[data-express-action]') : null;
      if (expressAction) { handleExpressAction(expressAction.getAttribute('data-express-action')); return; }
      var expressOption = t.closest ? t.closest('[data-express-option]') : null;
      if (expressOption) { answerExpressOption(+expressOption.getAttribute('data-express-option')); return; }

      var retryBtn = t.closest ? t.closest('[data-retry-quiz]') : null;
      if (retryBtn) { retryQuiz(retryBtn.getAttribute('data-retry-quiz')); return; }
      if (t.id === 'reset-all-progress') { resetProgress(); return; }
      if (t.id === 'pace-calculate') { updatePaceAnalyzer(); return; }

      var dbChip = t.closest ? t.closest('[data-db]') : null;
      if (dbChip) { switchDatabase(dbChip.getAttribute('data-db')); return; }

      var runBtn = t.closest ? t.closest('.btn-run') : null;
      if (runBtn && L) {
        var i = +runBtn.getAttribute('data-ex');
        var boxEl = document.getElementById('exr-' + i);
        if (boxEl && L.examples[i]) boxEl.innerHTML = renderResult(runSql(L.examples[i].sql));
        return;
      }
      var opt = t.closest ? t.closest('.opt') : null;
      if (opt && L) {
        var qEl = opt.closest('.q');
        var qi = +qEl.getAttribute('data-q');
        var oi = +opt.getAttribute('data-o');
        if (!state.progress.quiz[L.id]) state.progress.quiz[L.id] = { ans: {} };
        if (state.progress.quiz[L.id].ans[qi] === undefined) {
          state.progress.quiz[L.id].ans[qi] = oi;
          saveProgress();
          syncGameProgress();
          syncGameBadges();
          saveGameState();
          renderLesson(L.id);
          renderSidebar();
        }
        return;
      }
      var nextTaskButton = t.closest ? t.closest('[data-task-next]') : null;
      if (nextTaskButton) { renderLesson(nextTaskButton.getAttribute('data-task-next')); renderSidebar(); return; }
      var restartTasksButton = t.closest ? t.closest('[data-task-restart]') : null;
      if (restartTasksButton && L) {
        getLessonTasks(L).forEach(function (task, index) {
          delete state.progress.taskItems[getTaskProgressKey(L, index)];
        });
        state.progress.tasks[L.id] = false;
        delete state.progress.completedAt[L.id];
        saveProgress();
        syncGameProgress();
        syncGameBadges();
        saveGameState();
        renderLesson(L.id);
        renderSidebar();
        return;
      }
      if (t.id === 'btn-check' && L) { checkTask(L); return; }
      if (t.id === 'btn-hint' && L) {
        state.hintShown[getTaskStateKey(L, getDisplayedTaskIndex(L))] = true;
        renderLesson(L.id); renderSidebar(); return;
      }
      if (t.id === 'btn-solution' && L) {
        state.solutionShown[getTaskStateKey(L, getDisplayedTaskIndex(L))] = true;
        renderLesson(L.id); renderSidebar(); return;
      }
      if (t.id === 'btn-run-sql') { runSandbox(); return; }
      if (t.id === 'btn-reset-db') {
        resetDb();
        document.getElementById('sandbox-result').innerHTML = '<div class="box box-note">' + locText('Database recreated from scratch — all data is back to the initial state.', 'База пересоздана заново — все данные как на старте.') + '</div>';
        return;
      }
      var chip = t.closest ? t.closest('.chip') : null;
      if (chip) {
        var sql = chip.getAttribute('data-sql');
        if (!sql || state.page !== 'sandbox') return;
        var ta = document.getElementById('sandbox-input');
        setSandboxDraft(sql);
        if (ta) { ta.value = sql; runSandbox(); }
        return;
      }
    });
    content.addEventListener('input', function (e) {
      if (e.target.id === 'exam-input' && currentExamItem()) currentExamItem().draft = e.target.value;
      if (e.target.id === 'pace-hours') updatePaceAnalyzer();
    });
  }

  /* ---------- старт ---------- */
  function init() {
    if (typeof initSqlJs !== 'function') {
      document.getElementById('loading').innerHTML = locText('❌ Could not load the SQL engine. Check that the vendor/ folder is next to the page.', '❌ Не удалось загрузить SQL-движок. Проверь, что рядом лежит папка vendor/.');
      return;
    }
    initSqlJs({ locateFile: function (f) { return 'vendor/' + f; } }).then(function (SQL) {
      SQL_NS = SQL.Database;
      recreateDatabase('academy');
      document.getElementById('loading').classList.add('hidden');
      applyStaticLanguage();
      bindEvents();
      window.addEventListener('beforeprint', openDetailsForPrint);
      window.addEventListener('afterprint', restoreDetailsAfterPrint);
      window.addEventListener('hashchange', function () {
        setNavOpen(false);
        route();
      });
      route();
    }).catch(function (err) {
      document.getElementById('loading').innerHTML = locText('❌ Database initialization error: ', '❌ Ошибка инициализации базы: ') + escHtml(err && err.message ? err.message : err);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
