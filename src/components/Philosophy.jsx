import React from 'react';
import { Lightbulb, Target, Sparkles, ShieldCheck } from 'lucide-react';

export default function Philosophy() {
  const principles = [
    {
      num: '01',
      title: 'Creativity With Purpose',
      description: 'Every visual should communicate a clear message.',
      icon: Lightbulb,
      color: '#ff3366',
    },
    {
      num: '02',
      title: 'Strategy Before Aesthetics',
      description: 'Design should support business goals and audience needs.',
      icon: Target,
      color: '#8b5cf6',
    },
    {
      num: '03',
      title: 'Simplicity Creates Recognition',
      description: 'The strongest brands are clear, memorable, and consistent.',
      icon: ShieldCheck,
      color: '#f59e0b',
    },
  ];

  return (
    <section id="philosophy" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px' }}>
          <div className="studio-tag" style={{ marginBottom: '16px' }}>
            <Sparkles size={16} />
            <span>Guiding Principles</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginBottom: '16px' }}>
            Design <span className="gradient-text-magenta">Philosophy</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            The core principles that guide every visual campaign, identity, and interface created in my studio.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
          }}
        >
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="glass-card"
                style={{
                  padding: '36px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2.5rem',
                      fontWeight: 900,
                      color: item.color,
                      opacity: 0.3,
                    }}
                  >
                    {item.num}
                  </span>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: `${item.color}15`,
                      border: `1px solid ${item.color}33`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon color={item.color} size={24} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '8px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
