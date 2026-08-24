import React from 'react';
import { Wrench, CheckCircle2, Sparkles, Layers, Image, Layout, Box, Award } from 'lucide-react';

export default function Skills() {
  const skillsList = [
    { name: 'Adobe Photoshop', category: 'Raster Graphics & Creative Manipulation', icon: Image, color: '#31a8ff' },
    { name: 'Canva', category: 'Rapid Marketing Collaterals & Assets', icon: Sparkles, color: '#00c4cc' },
    { name: 'Adobe Illustrator', category: 'Vector Branding & Logo Systems', icon: Layers, color: '#ff9a00' },
    { name: 'Figma', category: 'UI/UX & Interactive Prototyping', icon: Layout, color: '#f24e1e' },
    { name: 'Adobe InDesign', category: 'Print & Digital Editorial Layouts', icon: Box, color: '#ff0055' },
  ];

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 60px' }}>
          <div className="studio-pill" style={{ marginBottom: '16px' }}>
            <Wrench size={14} />
            <span>CREATIVE TOOLKIT & SOFTWARE</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', fontWeight: 900, marginBottom: '16px' }}>
            Skills & <span className="gradient-text-magenta">Software</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.12rem' }}>
            Industry-standard tools and design software used to build compelling visual identities and platforms.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '24px',
          }}
        >
          {skillsList.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.name}
                className="cyber-card"
                style={{
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '18px',
                  position: 'relative',
                  overflow: 'hidden',
                  borderColor: `${skill.color}35`,
                }}
              >
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '20px',
                    background: `${skill.color}15`,
                    border: `1px solid ${skill.color}45`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 30px ${skill.color}30`,
                  }}
                >
                  <IconComponent size={32} color={skill.color} />
                </div>

                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '6px' }}>{skill.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{skill.category}</p>
                </div>

                <div
                  className="font-accent"
                  style={{
                    marginTop: 'auto',
                    padding: '6px 14px',
                    borderRadius: '100px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    fontSize: '0.78rem',
                    color: 'var(--neon-magenta)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle2 size={14} color="var(--neon-magenta)" />
                  <span>PROFICIENT SPECIALIST</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
