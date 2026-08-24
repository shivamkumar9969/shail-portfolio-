import React from 'react';
import { Lightbulb, Target, ShieldCheck, Sparkles } from 'lucide-react';

export default function Philosophy() {
  const principles = [
    {
      num: '01',
      title: 'Creativity With Purpose',
      description: 'Every visual should communicate a clear message.',
      icon: Lightbulb,
    },
    {
      num: '02',
      title: 'Strategy Before Aesthetics',
      description: 'Design should support business goals and audience needs.',
      icon: Target,
    },
    {
      num: '03',
      title: 'Simplicity Creates Recognition',
      description: 'The strongest brands are clear, memorable, and consistent.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="philosophy" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 60px' }}>
          <div className="luxury-tag" style={{ marginBottom: '16px' }}>
            <Sparkles size={14} />
            <span>GUIDING DESIGN PHILOSOPHY</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginBottom: '16px' }}>
            Design <span className="gold-gradient-text">Philosophy</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            The core principles that guide every visual campaign, identity, and interface created in my studio.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
          }}
        >
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="luxury-card"
                style={{
                  padding: '36px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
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
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '2.5rem',
                      fontWeight: 800,
                      color: 'var(--gold-champagne)',
                      opacity: 0.35,
                    }}
                  >
                    {item.num}
                  </span>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'rgba(212, 175, 55, 0.1)',
                      border: '1px solid var(--border-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon color="var(--gold-champagne)" size={22} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.65 }}>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
