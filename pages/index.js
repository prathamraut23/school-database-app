import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <section className="hero fullbleed" style={{backgroundImage: 'url(/home-hero.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className="hero-inner">
          <h1>Find the right school</h1>
          <p>Discover, add, and manage schools effortlessly.</p>
          <div className="actions" style={{justifyContent:'center'}}>
            <Link href="/showSchools"><button>Browse Schools</button></Link>
            <Link href="/addSchool"><button className="secondary">Add School</button></Link>
          </div>
        </div>
      </section>
      <div style={{height:20}} />

      <section className="section">
        <h2 className="section-title">Why use this app?</h2>
        <div className="features">
          <div className="feature-card">
            <h3 className="feature-title">Fast uploads</h3>
            <p className="feature-desc">Add schools with images in seconds using a simple form.</p>
          </div>
          <div className="feature-card">
            <h3 className="feature-title">Beautiful listings</h3>
            <p className="feature-desc">Responsive, product-like cards for a great browsing experience.</p>
          </div>
          <div className="feature-card">
            <h3 className="feature-title">Easy management</h3>
            <p className="feature-desc">Edit or delete schools anytime with one click.</p>
          </div>
        </div>
      </section>
    </main>
  );
}


