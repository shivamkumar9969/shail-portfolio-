import React from 'react';
import { Sparkles, ArrowRight, Layers, Brush, Smartphone, Eye } from 'lucide-react';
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
      {/* Background Orbs */}
      <div
        className="glow-orb"
        style={{
          width: '500px',
          height: '500px',
          background: 'rgba(255, 51, 102, 0.15)',
          top: '10%',
          left: '-100px',
        }}
      />
      <div
        className="glow-orb"
        style={{
          width: '600px',
          height: '600px',
          background: 'rgba(139, 92, 246, 0.12)',
          bottom: '5%',
          right: '-150px',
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
          {/* Left Column: Headline & Intro */}
          <div>
            <div className="studio-tag" style={{ marginBottom: '24px' }}>
              <Sparkles size={16} />
              <span>Visual Storyteller & Brand Designer</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
                lineHeight: 1.1,
                fontWeight: 800,
                marginBottom: '24px',
              }}
            >
              Hi, I'm <span className="gradient-text-magenta">Sahil Thakur</span> 👋
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.25rem, 2.5vw, 1.8rem)',
                lineHeight: 1.35,
                fontWeight: 600,
                color: '#e2e8f0',
                marginBottom: '20px',
              }}
            >
              I design experiences that are <span style={{ color: 'var(--primary-magenta)' }}>visually compelling</span>, <span style={{ color: 'var(--primary-violet)' }}>intuitive</span> & <span style={{ color: 'var(--primary-amber)' }}>human</span>.
            </p>

            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.6,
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
                { label: 'Graphic Designer', icon: Brush, color: '#ff3366' },
                { label: 'UI/UX Designer', icon: Layers, color: '#8b5cf6' },
                { label: 'App Designer', icon: Smartphone, color: '#f59e0b' },
              ].map((role) => {
                const IconComponent = role.icon;
                return (
                  <div
                    key={role.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      borderRadius: '14px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-glass)',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: '#fff',
                    }}
                  >
                    <IconComponent size={18} color={role.color} />
                    <span>{role.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <a
                href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '16px 36px',
                  borderRadius: '100px',
                  background: 'linear-gradient(135deg, #ff3366, #8b5cf6)',
                  color: '#fff',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '1rem',
                  boxShadow: '0 8px 30px rgba(255, 51, 102, 0.4)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(255, 51, 102, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(255, 51, 102, 0.4)';
                }}
              >
                <LinkedinIcon size={20} />
                <span>Let's Work Together</span>
              </a>

              <a
                href="#work"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '16px 32px',
                  borderRadius: '100px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-glass)',
                  color: '#fff',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(255, 51, 102, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'var(--border-glass)';
                }}
              >
                <span>Selected Work</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Holographic Canvas Card */}
          <div style={{ position: 'relative' }} className="hero-visual">
            <div
              className="glass-card animate-float"
              style={{
                padding: '36px',
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(145deg, rgba(20, 21, 33, 0.8), rgba(12, 13, 20, 0.9))',
                borderColor: 'rgba(255, 51, 102, 0.2)',
              }}
            >
              {/* Decorative top bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '28px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', letterSpacing: '0.1em' }}>
                  STORYBOARD_v2.0
                </span>
              </div>

              {/* Design Canvas Visual Showcase */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                }}
              >
                <div
                  style={{
                    padding: '20px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, rgba(255, 51, 102, 0.12), rgba(139, 92, 246, 0.12))',
                    border: '1px dashed rgba(255, 51, 102, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary-magenta)', fontWeight: 700, textTransform: 'uppercase' }}>
                      Brand Visual Identity
                    </span>
                    <h4 style={{ fontSize: '1.2rem', marginTop: '4px' }}>500+ Creatives Crafted</h4>
                  </div>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'var(--primary-magenta)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 15px rgba(255, 51, 102, 0.5)',
                    }}
                  >
                    <Eye color="#fff" size={22} />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                  }}
                >
                  <div
                    style={{
                      padding: '18px',
                      borderRadius: '16px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-glass)',
                    }}
                  >
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-amber)', display: 'block' }}>
                      100+
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Brochures & Print Projects</span>
                  </div>

                  <div
                    style={{
                      padding: '18px',
                      borderRadius: '16px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-glass)',
                    }}
                  >
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-violet)', display: 'block' }}>
                      +40%
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Brand Growth & Impact</span>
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
