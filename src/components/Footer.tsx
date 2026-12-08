interface FooterProps {
  personName: string;
  footerNote: string;
}

export function Footer({ personName, footerNote }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong className="brand-mark">{personName}</strong>
          <p className="footer-note">{footerNote}</p>
        </div>

        <div className="footer-links">
          <a href="#atas" className="nav-link">
            Kembali ke atas
          </a>
          <span className="mono-meta">2026</span>
        </div>
      </div>
    </footer>
  );
}
