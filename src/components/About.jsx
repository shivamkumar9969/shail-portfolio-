import React from 'react';
import { User, Palette, Target, Compass, Sparkles, Award } from 'lucide-react';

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
          {/* Left Studio Card */}
          <div style={{ position: 'relative' }}>
            <div
              className="luxury-card"
              style={{
                padding: '44px',
                textAlign: 'center',
                background: 'linear-gradient(160deg, rgba(212, 175, 55, 0.06), rgba(18, 20, 26, 0.9))',
                borderColor: 'var(--border-gold-hover)',
              }}
            >
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #d4af37, #e5c158)',
                  margin: '0 auto 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 30px rgba(212, 175, 55, 0.35)',
                }}
              >
                <Palette size={44} color="#0a0b0e" />
              </div>

              <h3 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '6px' }}>Sahil Thakur</h3>
              <p style={{ color: 'var(--gold-champagne)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '24px' }}>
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
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Focus</span>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '2px', color: '#fff' }}>Visual Identities</p>
                </div>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Mediums</span>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '2px', color: '#fff' }}>Digital & Print</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div>
            <div className="luxury-tag" style={{ marginBottom: '16px' }}>
              <User size={14} />
              <span>ABOUT MY BRANDING PRACTICE</span>
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, marginBottom: '22px', lineHeight: 1.25 }}>
              Crafting <span className="gold-gradient-text">Visual Identities</span> & Creative Campaigns
            </h2>

            <p style={{ fontSize: '1.15rem', lineHeight: 1.7, color: '#f8f9fa', marginBottom: '20px', fontWeight: 500 }}>
              Graphic Designer with expertise in branding, visual communication, social media design, advertising creatives, website design, and UI/UX.
            </p>

            <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '32px' }}>
              I thrive in <strong style={{ color: '#fff' }}>Visual Storytelling</strong> and <strong style={{ color: '#fff' }}>Creative Strategy</strong>, transforming ideas into memorable brand experiences across digital and print mediums.
            </p>

            {/* Core Capability Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div
                style={{
                  padding: '18px',
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-gold)',
                }}
              >
                <Target size={22} color="var(--gold-champagne)" style={{ marginBottom: '8px' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px', color: '#fff' }}>Strategic Branding</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Cohesive visual identities for multi-channel platforms.</p>
              </div>

              <div
                style={{
                  padding: '18px',
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-gold)',
                }}
              >
                <Compass size={22} color="var(--gold-accent)" style={{ marginBottom: '8px' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px', color: '#fff' }}>Campaign Architecture</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>High-converting event, sports & admission creatives.</p>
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
