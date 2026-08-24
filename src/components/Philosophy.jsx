import React from 'react';
import { Lightbulb, Target, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function Philosophy() {
  const principles = [
    {
      num: '01',
      title: 'Creativity With Purpose',
      description: 'Every visual should communicate a clear message.',
      icon: Lightbulb,
      color: '#ff0055',
    },
    {
      num: '02',
      title: 'Strategy Before Aesthetics',
      description: 'Design should support business goals and audience needs.',
      icon: Target,
      color: '#7928ca',
    },
    {
      num: '03',
      title: 'Simplicity Creates Recognition',
      description: 'The strongest brands are clear, memorable, and consistent.',
      icon: ShieldCheck,
      color: '#ffb800',
    },
  ];

  return (
    <section id="philosophy" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 60px' }}>
          <div className="studio-pill" style={{ marginBottom: '16px' }}>
            <Sparkles size={14} />
            <span>GUIDING DESIGN PHILOSOPHY</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', fontWeight: 900, marginBottom: '16px' }}>
            Design <span className="gradient-text-magenta">Philosophy</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.12rem' }}>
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
                className="cyber-card"
                style={{
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  position: 'relative',
                  overflow: 'hidden',
                  borderColor: `${item.color}33`,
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
                      fontSize: '2.8rem',
                      fontWeight: 900,
                      color: item.color,
                      opacity: 0.35,
                    }}
                  >
                    {item.num}
                  </span>
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      background: `${item.color}15`,
                      border: `1px solid ${item.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 0 25px ${item.color}25`,
                    }}
                  >
                    <Icon color={item.color} size={26} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.65 }}>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
