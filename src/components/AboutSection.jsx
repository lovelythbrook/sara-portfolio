import React from 'react';
import { GraduationCap, Award, Compass, Sparkles, BookOpen, Palette, Layers, PenTool } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Portrait & Credentials */}
          <div>
            <div className="about-portrait-card">
              <div className="about-portrait-wrap">
                <img 
                  src="portfolio/portrait_sara.jpg" 
                  alt="Sagarika Prasad (Sara)" 
                  loading="lazy"
                />
              </div>

              <div className="about-credentials">
                <div className="credential-item">
                  <GraduationCap size={18} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Candidate for Bachelor of Design (B.Des)</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Admissions Portfolio • 2026–2027</span>
                  </div>
                </div>

                <div className="credential-item">
                  <Compass size={18} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Core Disciplines</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Concept Art, Ink & Graphite, Observational Anatomy</span>
                  </div>
                </div>

                <div className="credential-item">
                  <Award size={18} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Studio Practice</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Fineliner, 2B–8B Graphite, Gouache & Digital Painting</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Academic Story, Future Aspirations & Philosophy */}
          <div>
            <span className="editorial-tag">Candidate Profile & Statement of Purpose</span>
            <h2 className="section-title">About Sagarika Prasad (Sara)</h2>

            <blockquote id="philosophy" className="philosophy-quote">
              “To me, design is more than just aesthetics—it is a tool to tell stories, navigate identities, and find the perfect balance between enduring values and constant change.”
            </blockquote>

            <div className="about-body-text">
              <p style={{ marginBottom: '1rem' }}>
                I am a 17-year-old self-taught artist and illustrator preparing for undergraduate design studies. Art has always held a central place in my life—whether sketching in the margins of rough notebooks, building digital illustrations layer by layer, or studying light, rhythm, and character through music, cinema, and video games.
              </p>
              <p>
                Pursuing a <strong>Bachelor of Design (B.Des)</strong> is the natural next step to pair my intuitive visual storytelling with structured design methodology—translating observational anatomy, sequential pacing, and bold chromatic contrast into purposeful visual communication and interactive worlds.
              </p>
            </div>

            {/* Future Interests & Areas of Study */}
            <div style={{ marginTop: '2.5rem' }}>
              <h3 style={{ 
                fontFamily: 'var(--font-display)', 
                fontSize: '1.25rem', 
                fontWeight: 700,
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}>
                <Sparkles size={18} color="var(--accent-terracotta)" />
                Future Inquiries & Academic Interests
              </h3>

              <div className="aspirations-grid">
                <div className="aspiration-card">
                  <div style={{ color: 'var(--accent-terracotta)', marginBottom: '0.5rem' }}>
                    <Layers size={22} />
                  </div>
                  <h4 className="aspiration-title">Visual Storytelling & Concept Art</h4>
                  <p className="aspiration-desc">
                    Building cohesive character silhouettes, sequential comic pacing, and atmospheric world-building informed by cinema and games.
                  </p>
                </div>

                <div className="aspiration-card">
                  <div style={{ color: 'var(--accent-terracotta)', marginBottom: '0.5rem' }}>
                    <PenTool size={22} />
                  </div>
                  <h4 className="aspiration-title">Observational Anatomy & Form</h4>
                  <p className="aspiration-desc">
                    Deconstructing hands, cranial planes, drapery, and animal locomotion into geometric volumes before adding surface detail.
                  </p>
                </div>

                <div className="aspiration-card">
                  <div style={{ color: 'var(--accent-terracotta)', marginBottom: '0.5rem' }}>
                    <Palette size={22} />
                  </div>
                  <h4 className="aspiration-title">Chiaroscuro & Experimental Color</h4>
                  <p className="aspiration-desc">
                    Testing stark ink spot-blacks, gouache color blocking, and non-naturalistic thermal and neon palettes to heighten mood.
                  </p>
                </div>

                <div className="aspiration-card">
                  <div style={{ color: 'var(--accent-terracotta)', marginBottom: '0.5rem' }}>
                    <BookOpen size={22} />
                  </div>
                  <h4 className="aspiration-title">Editorial Zines & Typography</h4>
                  <p className="aspiration-desc">
                    Integrating hand-lettered blackletter, halftone collage, and expressive layout hierarchy in independent print and digital media.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
