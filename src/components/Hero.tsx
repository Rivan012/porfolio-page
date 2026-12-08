import type { PortfolioConfig } from '../types/portfolio';

interface HeroProps {
  config: PortfolioConfig;
}

export function Hero({ config }: HeroProps) {
  return (
    <section id="atas" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role">{config.roleHeadline}</p>
          <h1 id="hero-heading" className="hero-title">
            {config.heroTitle}
          </h1>
          <p className="hero-lead">{config.heroLead}</p>

          <div className="hero-actions">
            <a href="#karya" className="btn btn-primary">
              Lihat daftar karya
            </a>
            <a href="#kontak" className="btn btn-secondary">
              Kirim pesan proyek
            </a>
          </div>
        </div>

        <aside className="hero-aside" aria-label="Ringkasan identitas">
          <figure className="hero-portrait-frame">
            <img
              src={config.portraitImage}
              alt={config.portraitAlt}
              width={819}
              height={1024}
              fetchPriority="high"
              className="hero-portrait-img"
            />
            <figcaption className="hero-portrait-caption">
              <div className="hero-fact-row">
                <span className="hero-fact-label">DOMISILI</span>
                <span className="hero-fact-value">{config.location}</span>
              </div>
              <div className="hero-fact-row">
                <span className="hero-fact-label">PENDIDIKAN</span>
                <span className="hero-fact-value">{config.educationBadge}</span>
              </div>
              <div className="hero-fact-row">
                <span className="hero-fact-label">FOKUS KERJA</span>
                <span className="hero-fact-value">{config.focusArea}</span>
              </div>
            </figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
}
