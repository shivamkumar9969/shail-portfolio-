import React, { useState } from 'react';
import { Sparkles, ArrowRight, Brush, Layers, Smartphone, Eye, Award, TrendingUp, Compass, Star } from 'lucide-react';
import { LinkedinIcon } from './Icons';

export default function Hero() {
  const [activePersona, setActivePersona] = useState('graphic');

  const personaPreviews = {
    graphic: {
      tag: 'BRANDING & CREATIVE CAMPAIGNS',
      title: '500+ Admission & Event Creatives',
      metric: '500+ Designs',
      metricLabel: 'Multi-Platform Campaigns',
      detail: 'Crafted impactful visual identities, banners, and sports promotions for Guru Kashi University.',
      gradient: 'linear-gradient(135deg, rgba(255, 0, 85, 0.2), rgba(121, 40, 202, 0.2))',
      accentColor: '#ff0055',
    },
    uiux: {
      tag: 'DIGITAL ECOSYSTEMS & WEB PLATFORMS',
      title: 'Healthcare, Real Estate & Radio Ecosystem',
      metric: '+36% Engagement',
      metricLabel: 'Conversion Boost +28%',
      detail: 'Unified digital pharmacy, property discovery, and streaming audio applications.',
      gradient: 'linear-gradient(135deg, rgba(121, 40, 202, 0.2), rgba(0, 223, 216, 0.2))',
      accentColor: '#7928ca',
    },
    app: {
      tag: 'MOBILE & INTERACTIVE EXPERIENCES',
      title: 'Streamlined App & Web Interfaces',
      metric: '+40% Brand Impact',
      metricLabel: '100+ Print & Digital Assets',
      detail: 'Combining strategic layouts, intuitive visual flows, and strong typography.',
      gradient: 'linear-gradient(135deg, rgba(255, 184, 0, 0.2), rgba(255, 0, 85, 0.2))',
      accentColor: '#ffb800',
    },
  };

  const currentPreview = personaPreviews[activePersona];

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
      {/* Background Neon Orbs */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '-8%',
          width: '550px',
          height: '550px',
          background: 'rgba(255, 0, 85, 0.15)',
          filter: 'blur(110px)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '-8%',
          width: '600px',
          height: '600px',
          background: 'rgba(121, 40, 202, 0.15)',
          filter: 'blur(110px)',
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
          {/* Left Column: Kinetic Headline & Story */}
          <div>
            <div className="studio-pill" style={{ marginBottom: '24px' }}>
              <Sparkles size={14} />
              <span>Visual Storyteller & Creative Designer</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
                lineHeight: 1.08,
                fontWeight: 900,
                marginBottom: '24px',
                letterSpacing: '-0.03em',
              }}
            >
              Hi, I'm <span className="gradient-text-magenta">Sahil Thakur</span> 👋
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.25rem, 2.5vw, 1.8rem)',
                lineHeight: 1.35,
                fontWeight: 700,
                color: '#f8fafc',
                marginBottom: '20px',
              }}
            >
              I design experiences that are <span style={{ color: 'var(--neon-magenta)' }}>visually compelling</span>,{' '}
              <span style={{ color: 'var(--electric-violet)' }}>intuitive</span> &{' '}
              <span style={{ color: 'var(--radiant-cyan)' }}>human</span>.
            </p>

            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.65,
                color: 'var(--text-muted)',
                maxWidth: '600px',
                marginBottom: '36px',
              }}
            >
              Helping brands communicate effectively through thoughtful design, seamless user experiences, and creative visual storytelling.
            </p>

            {/* Interactive Role Switcher Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '40px',
              }}
            >
              {[
                { id: 'graphic', label: 'Graphic Designer', icon: Brush, color: '#ff0055' },
                { id: 'uiux', label: 'UI/UX Designer', icon: Layers, color: '#7928ca' },
                { id: 'app', label: 'App Designer', icon: Smartphone, color: '#ffb800' },
              ].map((role) => {
                const IconComp = role.icon;
                const isActive = activePersona === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => setActivePersona(role.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 20px',
                      borderRadius: '100px',
                      background: isActive ? 'rgba(255, 0, 85, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      border: isActive ? '1px solid var(--neon-magenta)' : '1px solid var(--border-glass)',
                      fontSize: '0.92rem',
                      fontWeight: 700,
                      color: isActive ? '#fff' : 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: isActive ? '0 0 20px rgba(255, 0, 85, 0.3)' : 'none',
                    }}
                  >
                    <IconComp size={18} color={role.color} />
                    <span>{role.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Action CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <a
                href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon-magenta"
              >
                <LinkedinIcon size={20} />
                <span>Let's Work Together</span>
              </a>

              <a href="#work" className="btn-outline-glass">
                <span>Selected Work</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Showcase Stage */}
          <div style={{ position: 'relative' }} className="hero-visual">
            <div
              className="cyber-card animate-float"
              style={{
                padding: '36px',
                background: 'linear-gradient(160deg, rgba(20, 21, 33, 0.9), rgba(12, 13, 20, 0.95))',
                borderColor: currentPreview.accentColor + '55',
                boxShadow: `0 20px 50px -10px ${currentPreview.accentColor}33`,
              }}
            >
              {/* Studio Window Header */}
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
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
                </div>
                <span className="font-accent" style={{ fontSize: '0.78rem', color: 'var(--text-dim)', letterSpacing: '0.1em' }}>
                  SHOWCASE_CANVAS_v3.0
                </span>
              </div>

              {/* Dynamic Persona Preview Card */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div
                  style={{
                    padding: '24px',
                    borderRadius: '20px',
                    background: currentPreview.gradient,
                    border: `1px dashed ${currentPreview.accentColor}66`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <span
                    className="font-accent"
                    style={{
                      fontSize: '0.78rem',
                      color: currentPreview.accentColor,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                    }}
                  >
                    // {currentPreview.tag}
                  </span>
                  <h4 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{currentPreview.title}</h4>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {currentPreview.detail}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div
                    style={{
                      padding: '18px',
                      borderRadius: '16px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-glass)',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '1.8rem',
                        fontWeight: 900,
                        color: currentPreview.accentColor,
                        display: 'block',
                      }}
                    >
                      {currentPreview.metric}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {currentPreview.metricLabel}
                    </span>
                  </div>

                  <div
                    style={{
                      padding: '18px',
                      borderRadius: '16px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-glass)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '6px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} color="#ffb800" fill="#ffb800" />
                      ))}
                    </div>
                    <span style={{ fontSize: '0.82rem', color: '#fff', fontWeight: 600 }}>
                      Verified Visual Standards
                    </span>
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
