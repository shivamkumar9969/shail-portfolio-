import React from 'react';
import { Wrench, CheckCircle2, Sparkles, Layers, Image, Layout, Box } from 'lucide-react';

export default function Skills() {
  const skillsList = [
    { name: 'Adobe Photoshop', category: 'Raster Graphics & Photo Manipulation', icon: Image },
    { name: 'Canva', category: 'Rapid Marketing Collaterals & Assets', icon: Sparkles },
    { name: 'Adobe Illustrator', category: 'Vector Branding & Logo Systems', icon: Layers },
    { name: 'Figma', category: 'UI/UX & Interactive Prototyping', icon: Layout },
    { name: 'Adobe InDesign', category: 'Print & Digital Editorial Layouts', icon: Box },
  ];

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 60px' }}>
          <div className="luxury-tag" style={{ marginBottom: '16px' }}>
            <Wrench size={14} />
            <span>SOFTWARE & CREATIVE CAPABILITIES</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginBottom: '16px' }}>
            Skills & <span className="gold-gradient-text">Software</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Industry-standard tools and design software used to build compelling visual identities and platforms.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
          }}
        >
          {skillsList.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.name}
                className="luxury-card"
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '16px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    background: 'rgba(212, 175, 55, 0.08)',
                    border: '1px solid var(--border-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <IconComponent size={28} color="var(--gold-champagne)" />
                </div>

                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '4px' }}>{skill.name}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{skill.category}</p>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    padding: '4px 12px',
                    borderRadius: '100px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    fontSize: '0.75rem',
                    color: 'var(--gold-champagne)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={12} color="var(--gold-champagne)" />
                  <span>Proficient Specialist</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
