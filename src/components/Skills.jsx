import React from 'react';
import { Wrench, CheckCircle2, Sparkles, Layers, Image, Layout, Box } from 'lucide-react';

export default function Skills() {
  const skillsList = [
    { name: 'Adobe Photoshop', category: 'Raster Graphics & Editing', icon: Image, color: '#31a8ff' },
    { name: 'Canva', category: 'Rapid Visual Assets & Collaterals', icon: Sparkles, color: '#00c4cc' },
    { name: 'Adobe Illustrator', category: 'Vector Branding & Logos', icon: Layers, color: '#ff9a00' },
    { name: 'Figma', category: 'UI/UX & Interactive Prototyping', icon: Layout, color: '#f24e1e' },
    { name: 'Adobe InDesign', category: 'Editorial & Print Layouts', icon: Box, color: '#ff3366' },
  ];

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px' }}>
          <div className="studio-tag" style={{ marginBottom: '16px' }}>
            <Wrench size={16} />
            <span>Creative Toolbox</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginBottom: '16px' }}>
            Skills & <span className="gradient-text-magenta">Software</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Industry-standard tools and design software used to build compelling visual identities and platforms.
          </p>
        </div>

        {/* Skills Grid */}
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
                className="glass-card"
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
                    width: '64px',
                    height: '64px',
                    borderRadius: '18px',
                    background: `${skill.color}15`,
                    border: `1px solid ${skill.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 25px ${skill.color}25`,
                  }}
                >
                  <IconComponent size={30} color={skill.color} />
                </div>

                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>{skill.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{skill.category}</p>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    padding: '4px 12px',
                    borderRadius: '100px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    fontSize: '0.75rem',
                    color: 'var(--text-dim)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <CheckCircle2 size={12} color="var(--primary-magenta)" />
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
