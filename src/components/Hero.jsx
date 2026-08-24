import React from 'react';
import { Sparkles, ArrowRight, Brush, Layers, Smartphone, Award, TrendingUp, Eye } from 'lucide-react';
import { LinkedinIcon } from './Icons';

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        paddingTop: '160px',
        paddingBottom: '100px',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Soft Ambient Gold Glows */}
      <div
        style={{
          position: 'absolute',
          top: '12%',
          left: '-5%',
          width: '500px',
          height: '500px',
          background: 'rgba(212, 175, 55, 0.07)',
          filter: 'blur(100px)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          background: 'rgba(229, 193, 88, 0.06)',
          filter: 'blur(100px)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '60px',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left Column: Editorial Headline & Narrative */}
          <div>
            <div className="luxury-tag" style={{ marginBottom: '24px' }}>
              <Sparkles size={14} />
              <span>VISUAL BRANDING & CREATIVE DIRECTION</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5.5vw, 4.4rem)',
                lineHeight: 1.1,
                fontWeight: 800,
                marginBottom: '24px',
                letterSpacing: '-0.02em',
              }}
            >
              Hi, I'm <span className="gold-gradient-text">Sahil Thakur</span> 👋
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)',
                lineHeight: 1.4,
                fontWeight: 600,
                color: '#f8f9fa',
                marginBottom: '20px',
                fontFamily: 'var(--font-heading)',
              }}
            >
              I design experiences that are <span style={{ color: 'var(--gold-champagne)' }}>visually compelling</span>,{' '}
              <span style={{ color: 'var(--gold-accent)' }}>intuitive</span> &{' '}
              <span style={{ color: '#fff' }}>human</span>.
            </p>

            <p
              style={{
                fontSize: '1.08rem',
                lineHeight: 1.65,
                color: 'var(--text-muted)',
                maxWidth: '600px',
                marginBottom: '36px',
              }}
            >
              Helping brands communicate effectively through thoughtful design, seamless user experiences, and creative visual storytelling.
            </p>

            {/* Role Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '40px',
              }}
            >
              {[
                { label: 'Graphic Designer', icon: Brush },
                { label: 'UI/UX Designer', icon: Layers },
                { label: 'App Designer', icon: Smartphone },
              ].map((role) => {
                const IconComp = role.icon;
                return (
                  <div
                    key={role.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      borderRadius: '100px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-gold)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: '#f8f9fa',
                    }}
                  >
                    <IconComp size={16} color="var(--gold-champagne)" />
                    <span>{role.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <a
                href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <LinkedinIcon size={18} color="#0a0b0e" />
                <span>Let's Work Together</span>
              </a>

              <a href="#work" className="btn-outline-gold">
                <span>Explore Selected Work</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Studio Card */}
          <div style={{ position: 'relative' }} className="hero-visual">
            <div
              className="luxury-card"
              style={{
                padding: '36px',
                background: 'linear-gradient(160deg, rgba(20, 22, 28, 0.9), rgba(12, 13, 17, 0.95))',
                borderColor: 'var(--border-gold-hover)',
              }}
            >
              {/* Studio Window Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '28px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid var(--border-glass)',
                }}
              >
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#d4af37' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e5c158' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#64748b' }} />
                </div>
                <span className="luxury-tag" style={{ fontSize: '0.75rem', padding: '4px 12px' }}>
                  STUDIO ARCHIVE // 2026
                </span>
              </div>

              {/* Stats Showcase */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div
                  style={{
                    padding: '24px',
                    borderRadius: '16px',
                    background: 'rgba(212, 175, 55, 0.05)',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: 'var(--gold-champagne)', fontWeight: 700, textTransform: 'uppercase' }}>
                    CREATIVE DESIGN & BRANDING
                  </span>
                  <h4 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '6px', color: '#fff' }}>
                    Guru Kashi University Campaign
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Admissions, Sports, Events & Digital Content
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div
                    style={{
                      padding: '18px',
                      borderRadius: '14px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-glass)',
                    }}
                  >
                    <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--gold-champagne)', display: 'block' }}>
                      500+
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Creatives Designed</span>
                  </div>

                  <div
                    style={{
                      padding: '18px',
                      borderRadius: '14px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-glass)',
                    }}
                  >
                    <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--gold-accent)', display: 'block' }}>
                      +40%
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Brand Growth Impact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
