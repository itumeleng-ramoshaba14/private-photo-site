import Link from "next/link";

export default function HomePage() {
  return (
    <section className="page-hero">
      <div className="hero-card">
        <div className="auth-note">Private photo space • secure • shared with love</div>
        <h1 className="hero-title">A quiet little gallery for your favorite memories.</h1>
        <p className="hero-text">
          Keep your best moments together in one private place. Soft, simple, beautiful, and only for the two of you.
        </p>

        <div className="hero-actions">
          <Link href="/login" className="button" style={{ width: "auto" }}>
            Open your space
          </Link>
          <Link href="/gallery" className="button button-secondary" style={{ width: "auto" }}>
            View gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
