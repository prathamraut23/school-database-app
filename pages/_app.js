import '../styles/globals.css';
import Link from 'next/link';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <header className="site-header">
        <div className="inner">
          <div className="brand">School Database</div>
          <nav className="nav">
            <Link href="/">Home</Link>
            <Link href="/addSchool">Add School</Link>
            <Link href="/showSchools">Show Schools</Link>
          </nav>
        </div>
      </header>
      <div className="container">
        <Component {...pageProps} />
      </div>
    </>
  );
}


