import React from 'react';
import { Camera, Globe, ArrowUp, Lock, FileDown } from 'lucide-react';

export default function Footer({ onOpenStudio }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div className="brand-monogram">S</div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
                  Sagarika Prasad (Sara)
                </h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--accent-terracotta)', fontWeight: 600 }}>
                  Bachelor of Design (B.Des) Candidate • 2026–2027
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '380px', lineHeight: 1.6 }}>
              Self-taught artist and illustrator exploring digital concept art, intricate ink &amp; graphite studies, observational anatomy, and visual storytelling for undergraduate design admissions.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h5 className="footer-col-title">Navigation</h5>
            <ul className="footer-links">
              <li><a href="#hero" className="footer-link">Home / Overview</a></li>
              <li><a href="#works" className="footer-link">Selected Design Works</a></li>
              <li><a href="#about" className="footer-link">About Sara &amp; Vision</a></li>
              <li><a href="#philosophy" className="footer-link">Design Philosophy</a></li>
              <li>
                <a
                  href="portfolio/Sagarika_Prasad_Portfolio_2026_2027.pdf"
                  download="Sagarika_Prasad_Portfolio_2026_2027.pdf"
                  className="footer-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-terracotta)' }}
                >
                  <FileDown size={13} /> Download Portfolio PDF
                </a>
              </li>
              <li>
                <button 
                  onClick={onOpenStudio} 
                  className="footer-link" 
                  style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <Lock size={12} /> Sara&apos;s Creator Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Admissions Contact & Socials */}
          <div>
            <h5 className="footer-col-title">Admissions &amp; Connect</h5>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                <Camera size={16} color="var(--accent-terracotta)" />
                <span>@rrika_.o</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                <Globe size={16} color="var(--accent-terracotta)" />
                <span>Available for B.Des Portfolio Interviews &amp; Critiques</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sagarika Prasad (Sara). All artwork and studies are original works prepared for B.Des evaluation.</p>
          
          <button 
            onClick={scrollToTop} 
            className="btn-secondary" 
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={14} /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
