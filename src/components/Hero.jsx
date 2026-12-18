import React from 'react';
import { ArrowDownRight, FileDown, BookOpen, Film } from 'lucide-react';

export default function Hero({ onSelectFeatured, projectCount = 24, processGifCount = 6 }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-wrapper">
        {/* Left Column: Editorial Statement */}
        <div className="hero-content">
          <div className="hero-status-pill">
            <span className="status-indicator"></span>
            <span>Bachelor of Design (B.Des) Applicant Portfolio • 2026–2027</span>
          </div>

          <h1 className="hero-headline">
            Storytelling through <span className="serif-highlight">expressive illustration</span>, structural anatomy & visual contrast.
          </h1>

          <p className="hero-desc">
            Hi, I’m <strong>Sagarika Prasad (Sara)</strong>, a 17-year-old self-taught artist and illustrator preparing for undergraduate design school. 
            To me, design is more than aesthetics—it is a tool to tell stories, navigate identities, and balance enduring values with constant change across sketching, digital art, music, cinema, and games.
          </p>

          <div className="hero-ctas">
            <a href="#works" className="btn-primary">
              <span>Explore Works & Process</span>
              <ArrowDownRight size={18} />
            </a>
            <a
              href="portfolio/Sagarika_Prasad_Portfolio_2026_2027.pdf"
              download="Sagarika_Prasad_Portfolio_2026_2027.pdf"
              className="btn-secondary"
            >
              <FileDown size={17} />
              <span>Download Portfolio PDF</span>
            </a>
            <a href="#about" className="btn-secondary">
              <BookOpen size={17} />
              <span>About & Vision</span>
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="hero-stats-row">
            <div className="stat-item">
              <span className="stat-number">4</span>
              <span className="stat-label">Core Disciplines</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{processGifCount}</span>
              <span className="stat-label">Scratch-to-Finish GIFs</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{projectCount}</span>
              <span className="stat-label">Curated Works</span>
            </div>
          </div>
        </div>

        {/* Right Column: Featured Hero Artwork Spotlight */}
        <div className="hero-visual-side">
          <div 
            className="hero-visual-card"
            onClick={onSelectFeatured}
            style={{ cursor: 'pointer' }}
            title="Click to view full 4-stage case study & process"
          >
            <div className="hero-image-wrap">
              <img 
                src="portfolio/process_chromatic_noir.gif" 
                alt="Chromatic Noir scratch-to-finished process animation by Sagarika Prasad" 
                loading="eager"
              />
            </div>
            <div className="hero-card-meta">
              <div>
                <h3 className="hero-card-title">Chromatic Noir — Smoke & Tension</h3>
                <span className="hero-card-discipline">Character Illustration • Scratch-to-Finish Process</span>
              </div>
              <span className="editorial-tag" style={{ fontSize: '0.68rem', padding: '0.25rem 0.65rem' }}>
                <Film size={12} /> Process GIF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
