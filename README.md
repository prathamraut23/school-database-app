# School Database App

Pages Router Next.js app with MySQL and image uploads.

Setup
- Create `.env.local` with DB credentials:
  - `DB_HOST=localhost`
  - `DB_USER=root`
  - `DB_PASSWORD=`
  - `DB_DATABASE=school_db`

Install and Run
```bash
npm install
npm run dev
```

Database Table (auto-created on first request):
```sql
CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT,
  city TEXT,
  state TEXT,
  contact BIGINT,
  image TEXT,
  email_id TEXT
);
```

Pages
- `/addSchool` - add a new school (with validation and image upload)
- `/showSchools` - list schools in a responsive grid

Images are stored in `public/schoolImages` and served statically.


