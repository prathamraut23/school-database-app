import fs from 'fs';
import path from 'path';
import multer from 'multer';
import nextConnect from 'next-connect';
import { getPool, ensureSchema } from '../../lib/db';

export const config = { api: { bodyParser: false } };

const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname || '');
    cb(null, `${unique}${ext}`);
  },
});

const upload = multer({ storage });

const handler = nextConnect({
  onError(error, req, res) {
    res.status(500).json({ error: error.message });
  },
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  },
});

handler.get(async (req, res) => {
  await ensureSchema();
  const pool = getPool();
  const id = req.query.id ? Number(req.query.id) : null;
  if (id) {
    const [rows] = await pool.query('SELECT id, name, address, city, state, contact, image, email_id FROM schools WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    return res.json({ school: rows[0] });
  }
  const [rows] = await pool.query('SELECT id, name, address, city, state, contact, image, email_id FROM schools ORDER BY id DESC');
  res.json({ schools: rows });
});

handler.post(upload.single('image'), async (req, res) => {
  await ensureSchema();
  const pool = getPool();

  const imagePath = req.file ? `/schoolImages/${req.file.filename}` : null;
  const { name, address, city, state, contact, email_id } = req.body || {};

  if (!name) return res.status(400).json({ error: 'Name is required' });

  const [result] = await pool.query(
    'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [name, address || null, city || null, state || null, contact ? Number(contact) : null, imagePath, email_id || null]
  );

  res.status(201).json({ id: result.insertId });
});

handler.put(upload.single('image'), async (req, res) => {
  await ensureSchema();
  const pool = getPool();
  const id = Number(req.query.id);
  if (!id) return res.status(400).json({ error: 'Missing id' });

  const { name, address, city, state, contact, email_id } = req.body || {};
  const [[existing]] = await pool.query('SELECT image FROM schools WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Not found' });

  let newImage = existing.image;
  if (req.file) {
    newImage = `/schoolImages/${req.file.filename}`;
    if (existing.image) {
      const oldPath = path.join(process.cwd(), 'public', existing.image.replace(/^\//, ''));
      fs.promises.unlink(oldPath).catch(() => {});
    }
  }

  await pool.query(
    'UPDATE schools SET name=?, address=?, city=?, state=?, contact=?, image=?, email_id=? WHERE id=?',
    [name, address, city, state, contact ? Number(contact) : null, newImage, email_id, id]
  );

  res.json({ ok: true });
});

handler.delete(async (req, res) => {
  await ensureSchema();
  const pool = getPool();
  const id = Number(req.query.id);
  if (!id) return res.status(400).json({ error: 'Missing id' });

  const [[row]] = await pool.query('SELECT image FROM schools WHERE id = ?', [id]);
  if (!row) return res.status(404).json({ error: 'Not found' });

  await pool.query('DELETE FROM schools WHERE id = ?', [id]);

  if (row.image) {
    const filePath = path.join(process.cwd(), 'public', row.image.replace(/^\//, ''));
    fs.promises.unlink(filePath).catch(() => {});
  }

  res.json({ ok: true });
});

export default handler;


