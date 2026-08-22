import React, { useState } from 'react';
import { ExternalLink, TrendingUp, Layers, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SelectedWork() {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: '01',
      title: 'Guru Kashi University — Creative Design & Digital Branding',
      subtitle: 'Comprehensive Brand Architecture & Campaign Collaterals',
      description:
        'Crafted impactful admission campaigns, event creatives, sports promotions, banners, posters, and social media content that helped build a strong and consistent visual identity across digital platforms.',
      tags: ['Admissions', 'Events', 'Sports', 'Branding', 'Social Media'],
      metrics: [
        { label: 'Creatives Designed', value: '500+' },
        { label: 'Campaign Coverage', value: 'Multi-Platform' },
      ],
      gradient: 'linear-gradient(135deg, rgba(255, 51, 102, 0.2), rgba(139, 92, 246, 0.2))',
      accentColor: '#ff3366',
      category: 'branding',
    },
    {
      id: '02',
      title: 'Brand & Marketing Brochure Design',
      subtitle: 'Print & Digital Editorial Storytelling',
      description:
        'Created visually compelling brochures that combined strong typography, strategic layouts, and engaging visuals to enhance brand communication and marketing effectiveness.',
      tags: ['Editorial Design', 'Brand Strategy', 'Typography', 'Marketing'],
      metrics: [
        { label: 'Creative Projects', value: '100+' },
        { label: 'Brand Impact', value: '+40%' },
      ],
      gradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(255, 51, 102, 0.2))',
      accentColor: '#f59e0b',
      category: 'print',
    },
    {
      id: '03',
      title: 'Websites Designed: Healthcare, Real Estate, Radio Ecosystem',
      subtitle: 'Multi-Industry Platform & App Interfaces',
      description:
        'Designed a unified digital platform comprising an online pharmacy, home agency website, and radio streaming application. Focused on creating seamless user journeys, intuitive interfaces, and consistent experiences across healthcare, property discovery, and entertainment services.',
      tags: ['Pharmacy UI', 'Real Estate', 'Radio Streaming', 'App Design'],
      metrics: [
        { label: 'User Engagement', value: '+36%' },
        { label: 'Conversion Rate', value: '+28%' },
      ],
      gradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.2))',
      accentColor: '#8b5cf6',
      category: 'digital',
    },
  ];

  const filteredProjects =
    activeTab === 'all' ? projects : projects.filter((p) => p.category === activeTab);

  return (
    <section id="work" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px' }}>
          <div className="studio-tag" style={{ marginBottom: '16px' }}>
            <Layers size={16} />
            <span>Featured Portfolio</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginBottom: '16px' }}>
            Selected <span className="gradient-text-magenta">Work</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Explore key creative campaigns, branding systems, and digital platform designs delivered with strategic precision.
          </p>

          {/* Filter Tabs */}
          <div
            style={{
              display: 'inline-flex',
              gap: '8px',
              padding: '6px',
              borderRadius: '100px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-glass)',
              marginTop: '32px',
            }}
          >
            {[
              { id: 'all', label: 'All Showcase' },
              { id: 'branding', label: 'Branding & Campaigns' },
              { id: 'print', label: 'Brochure & Print' },
              { id: 'digital', label: 'Web & App UI' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '100px',
                  border: 'none',
                  background: activeTab === tab.id ? 'var(--primary-magenta)' : 'transparent',
                  color: activeTab === tab.id ? '#fff' : 'var(--text-muted)',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                padding: '40px',
                background: `linear-gradient(145deg, rgba(18, 19, 28, 0.8), rgba(12, 13, 20, 0.95))`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Background ambient accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '300px',
                  height: '300px',
                  background: project.gradient,
                  filter: 'blur(80px)',
                  opacity: 0.5,
                  pointerEvents: 'none',
                }}
              />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.3fr 0.7fr',
                  gap: '40px',
                  alignItems: 'center',
                }}
                className="project-grid"
              >
                {/* Left side content */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      marginBottom: '16px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '2rem',
                        fontWeight: 900,
                        color: project.accentColor,
                        opacity: 0.8,
                      }}
                    >
                      {project.id}
                    </span>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--border-glass)',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, marginBottom: '16px' }}>
                    {project.title}
                  </h3>

                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem', marginBottom: '24px' }}>
                    {project.description}
                  </p>

                  {/* Skill/Tag Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '6px 14px',
                          borderRadius: '100px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid var(--border-glass)',
                          fontSize: '0.85rem',
                          color: '#e2e8f0',
                        }}
                      >
                        • {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right side metrics & visual card */}
                <div
                  style={{
                    padding: '28px',
                    borderRadius: '20px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-glass)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <TrendingUp size={20} color={project.accentColor} />
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Verified Impact Metrics</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {project.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '16px',
                          borderRadius: '14px',
                          background: 'rgba(0, 0, 0, 0.3)',
                          border: `1px solid ${project.accentColor}33`,
                        }}
                      >
                        <span
                          style={{
                            fontSize: '1.8rem',
                            fontWeight: 800,
                            color: project.accentColor,
                            display: 'block',
                            lineHeight: 1.2,
                          }}
                        >
                          {m.value}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .project-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}
