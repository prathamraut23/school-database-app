import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function refresh() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/schools');
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Failed to fetch');
      setSchools(body.schools || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleDelete(id) {
    if (!confirm('Delete this school?')) return;
    try {
      const res = await fetch(`/api/schools?id=${id}`, { method: 'DELETE' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Delete failed');
      setSchools((prev) => prev.filter((s) => s.id !== id));
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <main>
      <h1 className="page-title">Schools</h1>
      {loading && <p>Loading…</p>}
      {error && <p style={{color:'#b91c1c'}}>{error}</p>}
      {!loading && !error && (
        <div className="ref-grid">
          {schools.map((s) => (
            <article key={s.id} className="ref-card">
              <div className="ref-media">
                <img src={s.image || '/placeholder.png'} alt={s.name} />
                <div className="ref-badge">+</div>
              </div>
              <div className="ref-content">
                <div className="ref-meta">
                  <span className="ref-stars">★★★★★</span>
                  <span className="ref-chip">CBSE</span>
                </div>
                <span className="ref-city">{s.city}</span>
                <h3 className="ref-title">{s.name}</h3>
                <p className="ref-area">{s.address}</p>
              </div>
              <div className="ref-actions">
                <Link href={`/editSchool/${s.id}`}><button className="secondary">Edit</button></Link>
                <button className="danger" onClick={() => handleDelete(s.id)}>Delete</button>
              </div>
              <button className="ref-apply">Apply Now</button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}


