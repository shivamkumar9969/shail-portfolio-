import React from 'react';
import { User, Palette, Target, Compass, Sparkles, Award, Zap, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '60px',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* Left Studio Profile Stage */}
          <div style={{ position: 'relative' }}>
            <div
              className="cyber-card"
              style={{
                padding: '44px',
                textAlign: 'center',
                background: 'linear-gradient(160deg, rgba(255, 0, 85, 0.08), rgba(121, 40, 202, 0.1))',
                borderColor: 'rgba(255, 0, 85, 0.3)',
                boxShadow: '0 0 40px rgba(255, 0, 85, 0.2)',
              }}
            >
              <div
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '24px',
                  background: 'linear-gradient(135deg, #ff0055, #7928ca)',
                  margin: '0 auto 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 35px rgba(255, 0, 85, 0.5)',
                }}
              >
                <Palette size={48} color="#fff" />
              </div>

              <h3 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '6px' }}>Sahil Thakur</h3>
              <p className="font-accent" style={{ color: 'var(--neon-magenta)', fontWeight: 700, fontSize: '0.92rem', marginBottom: '24px' }}>
                Graphic Designer & Visual Branding Specialist
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    padding: '14px',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <span className="font-accent" style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                    SPECIALIZATION
                  </span>
                  <p style={{ fontSize: '0.92rem', fontWeight: 700, marginTop: '4px' }}>Visual Identities</p>
                </div>
                <div
                  style={{
                    padding: '14px',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <span className="font-accent" style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                    MEDIUMS
                  </span>
                  <p style={{ fontSize: '0.92rem', fontWeight: 700, marginTop: '4px' }}>Digital & Print</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div>
            <div className="studio-pill" style={{ marginBottom: '20px' }}>
              <User size={14} />
              <span>STUDIO CREATIVE PROFILE</span>
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 900, marginBottom: '24px', lineHeight: 1.2 }}>
              Crafting <span className="gradient-text-magenta">Visual Identities</span> & Creative Campaigns
            </h2>

            <p style={{ fontSize: '1.18rem', lineHeight: 1.7, color: '#f8fafc', marginBottom: '20px', fontWeight: 600 }}>
              Graphic Designer with expertise in branding, visual communication, social media design, advertising creatives, website design, and UI/UX.
            </p>

            <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '32px' }}>
              I thrive in <strong style={{ color: '#fff' }}>Visual Storytelling</strong> and <strong style={{ color: '#fff' }}>Creative Strategy</strong>, transforming ideas into memorable brand experiences across digital and print mediums.
            </p>

            {/* Core Capabilities */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '14px',
                    background: 'rgba(255, 0, 85, 0.1)',
                    border: '1px solid rgba(255, 0, 85, 0.3)',
                    color: '#ff0055',
                  }}
                >
                  <Target size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>Strategic Branding</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Cohesive visual identities for multi-channel platforms.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '14px',
                    background: 'rgba(121, 40, 202, 0.1)',
                    border: '1px solid rgba(121, 40, 202, 0.3)',
                    color: '#7928ca',
                  }}
                >
                  <Compass size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>Campaign Architecture</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>High-converting event, sports & admission creatives.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
