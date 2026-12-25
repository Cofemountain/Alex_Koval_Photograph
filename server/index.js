import express from 'express';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'inquiries.db');
const PORT = process.env.PORT || 3001;

// Инициализируем встроенную SQLite-базу Node.js и таблицу заявок
const db = new DatabaseSync(DB_PATH);
db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    service TEXT NOT NULL,
    budget TEXT DEFAULT '',
    details TEXT DEFAULT '',
    created_at TEXT NOT NULL
  )
`);

const app = express();
app.use(express.json());

function sanitizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// Получить все сохранённые заявки (новые сверху)
app.get('/api/inquiries', (_req, res) => {
  const rows = db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all();
  res.json(rows);
});

// Сохранить новую заявку с формы сайта
app.post('/api/inquiries', (req, res) => {
  const name = sanitizeText(req.body?.name);
  const email = sanitizeText(req.body?.email);
  const service = sanitizeText(req.body?.service);
  const budget = sanitizeText(req.body?.budget);
  const details = sanitizeText(req.body?.details);

  if (!name || !email || !email.includes('@') || !service) {
    return res.status(400).json({
      error: 'Заполните обязательные поля: имя, корректную почту и услугу.',
    });
  }

  const createdAt = new Date().toLocaleString('ru-RU', {
    timeZone: 'Europe/Moscow',
  });

  const insert = db.prepare(`
    INSERT INTO inquiries (name, email, service, budget, details, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = insert.run(name, email, service, budget, details, createdAt);

  return res.status(201).json({
    id: Number(result.lastInsertRowid),
    name,
    email,
    service,
    budget,
    details,
    created_at: createdAt,
  });
});

// Удалить заявку по ID из админ-панели
app.delete('/api/inquiries/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Некорректный ID заявки.' });
  }

  const result = db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Заявка не найдена.' });
  }

  return res.json({ deletedId: id });
});

app.listen(PORT, () => {
  process.stdout.write(`API заявок запущен: http://localhost:${PORT}\n`);
});

