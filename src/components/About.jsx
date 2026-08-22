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
          {/* Left Visual Badge */}
          <div style={{ position: 'relative' }}>
            <div
              className="glass-card"
              style={{
                padding: '44px',
                textAlign: 'center',
                background: 'linear-gradient(160deg, rgba(255, 51, 102, 0.08), rgba(139, 92, 246, 0.08))',
                borderColor: 'rgba(255, 51, 102, 0.25)',
              }}
            >
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '24px',
                  background: 'linear-gradient(135deg, #ff3366, #8b5cf6)',
                  margin: '0 auto 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 35px rgba(255, 51, 102, 0.4)',
                }}
              >
                <Palette size={44} color="#fff" />
              </div>

              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>Sahil Thakur</h3>
              <p style={{ color: 'var(--primary-magenta)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '24px' }}>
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
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Focus</span>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '2px' }}>Visual Identities</p>
                </div>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Media</span>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '2px' }}>Digital & Print</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div>
            <div className="studio-tag" style={{ marginBottom: '16px' }}>
              <User size={16} />
              <span>About Me</span>
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, marginBottom: '24px', lineHeight: 1.2 }}>
              Crafting <span className="gradient-text-magenta">Visual Identities</span> & Creative Campaigns
            </h2>

            <p style={{ fontSize: '1.15rem', lineHeight: 1.7, color: '#e2e8f0', marginBottom: '20px', fontWeight: 500 }}>
              Graphic Designer with expertise in branding, visual communication, social media design, advertising creatives, website design, and UI/UX.
            </p>

            <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '32px' }}>
              I thrive in <strong style={{ color: '#fff' }}>Visual Storytelling</strong> and <strong style={{ color: '#fff' }}>Creative Strategy</strong>, transforming ideas into memorable brand experiences across digital and print mediums.
            </p>

            {/* Core Capability Badges */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(255, 51, 102, 0.1)', color: '#ff3366' }}>
                  <Target size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Strategic Branding</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Cohesive visual identities for multi-channel platforms.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6' }}>
                  <Compass size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Campaign Architecture</h4>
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
