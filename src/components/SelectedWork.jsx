import React, { useState } from 'react';
import { ExternalLink, TrendingUp, Layers, Award, Sparkles, CheckCircle2, Eye, X, ArrowUpRight, Shield } from 'lucide-react';
import { LinkedinIcon } from './Icons';

export default function SelectedWork() {
  const [activeTab, setActiveTab] = useState('all');
  const [modalProject, setModalProject] = useState(null);

  const projects = [
    {
      id: '01',
      title: 'Guru Kashi University — Creative Design & Digital Branding',
      subtitle: 'Comprehensive Brand Architecture & Campaign Collaterals',
      shortDesc:
        'Crafted impactful admission campaigns, event creatives, sports promotions, banners, posters, and social media content that helped build a strong and consistent visual identity across digital platforms.',
      fullDetails:
        'Led end-to-end visual identity and multi-channel campaign creation for Guru Kashi University. Designed over 500+ creative assets across digital banners, event promotions, sports tournament branding, print posters, and social media collateral. Built visual consistency and elevated brand presence for diverse student, parent, and institutional audiences.',
      tags: ['Admissions', 'Events', 'Sports', 'Branding', 'Social Media'],
      deliverables: [
        'Admission Campaign Collateral (Banners, Posters, Flyers)',
        'University Sports & Cultural Event Branding',
        'Social Media Campaign Management (500+ Visual Assets)',
        'Print & Digital Multi-Platform Design System',
      ],
      metrics: [
        { label: 'Creatives Designed', value: '500+' },
        { label: 'Campaign Reach', value: 'Multi-Platform' },
      ],
      gradient: 'linear-gradient(135deg, rgba(255, 0, 85, 0.25), rgba(121, 40, 202, 0.25))',
      accentColor: '#ff0055',
      category: 'branding',
    },
    {
      id: '02',
      title: 'Brand & Marketing Brochure Design',
      subtitle: 'Print & Digital Editorial Storytelling',
      shortDesc:
        'Created visually compelling brochures that combined strong typography, strategic layouts, and engaging visuals to enhance brand communication and marketing effectiveness.',
      fullDetails:
        'Designed strategic brand brochures and marketing catalogs for enterprise clients. Combined hierarchy-driven grid layouts, custom typography, and high-resolution imagery to effectively showcase services and products. Over 100+ creative print & digital editorial projects executed with verified brand performance boosts.',
      tags: ['Editorial Design', 'Brand Strategy', 'Typography', 'Marketing'],
      deliverables: [
        'Corporate & Marketing Brochure Layouts',
        'Print & Digital Product Catalogs',
        'Typography & Hierarchy System Specification',
        'High-Impact Promotional Flysheets & Folders',
      ],
      metrics: [
        { label: 'Creative Projects', value: '100+' },
        { label: 'Brand Impact Boost', value: '+40%' },
      ],
      gradient: 'linear-gradient(135deg, rgba(255, 184, 0, 0.25), rgba(255, 0, 85, 0.25))',
      accentColor: '#ffb800',
      category: 'print',
    },
    {
      id: '03',
      title: 'Websites Designed: Healthcare, Real Estate, Radio Ecosystem',
      subtitle: 'Multi-Industry Platform & App Interfaces',
      shortDesc:
        'Designed a unified digital platform comprising an online pharmacy, home agency website, and radio streaming application. Focused on creating seamless user journeys, intuitive interfaces, and consistent experiences across healthcare, property discovery, and entertainment services.',
      fullDetails:
        'Architected modern user interfaces for three major digital platforms: an Online Pharmacy E-Commerce system, a Real Estate Property Discovery Agency, and a Live Radio Streaming Audio App. Focused on intuitive navigation, clear visual calls to action, responsive cross-device consistency, and measurable conversion gains.',
      tags: ['Pharmacy UI', 'Real Estate', 'Radio Streaming', 'App Design'],
      deliverables: [
        'Online Pharmacy E-Commerce Web & Mobile UI',
        'Real Estate Property Listing & Discovery Website',
        'Radio Streaming Live Audio Player Application UI',
        'Cross-Industry UI/UX Design System',
      ],
      metrics: [
        { label: 'User Engagement', value: '+36%' },
        { label: 'Conversion Rate', value: '+28%' },
      ],
      gradient: 'linear-gradient(135deg, rgba(121, 40, 202, 0.25), rgba(0, 223, 216, 0.25))',
      accentColor: '#7928ca',
      category: 'digital',
    },
  ];

  const filteredProjects =
    activeTab === 'all' ? projects : projects.filter((p) => p.category === activeTab);

  return (
    <section id="work" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 60px' }}>
          <div className="studio-pill" style={{ marginBottom: '16px' }}>
            <Layers size={14} />
            <span>FEATURED SHOWCASE GALLERY</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', fontWeight: 900, marginBottom: '16px' }}>
            Selected <span className="gradient-text-magenta">Work</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.12rem', lineHeight: 1.6 }}>
            Explore key creative campaigns, branding systems, print publications, and digital platform designs delivered with strategic precision.
          </p>

          {/* Interactive Filter Tabs */}
          <div
            style={{
              display: 'inline-flex',
              gap: '8px',
              padding: '6px',
              borderRadius: '100px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-glass)',
              marginTop: '32px',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {[
              { id: 'all', label: 'All Showcase' },
              { id: 'branding', label: 'Branding & Campaigns' },
              { id: 'print', label: 'Brochures & Print' },
              { id: 'digital', label: 'Web & App UI' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '10px 22px',
                  borderRadius: '100px',
                  border: 'none',
                  background: activeTab === tab.id ? 'linear-gradient(135deg, #ff0055, #7928ca)' : 'transparent',
                  color: activeTab === tab.id ? '#fff' : 'var(--text-muted)',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  fontFamily: 'var(--font-accent)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: activeTab === tab.id ? '0 4px 20px rgba(255, 0, 85, 0.4)' : 'none',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="cyber-card"
              style={{
                padding: '40px',
                background: `linear-gradient(160deg, rgba(16, 17, 28, 0.9), rgba(10, 11, 18, 0.96))`,
                borderColor: project.accentColor + '44',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top Card Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '24px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid var(--border-glass)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: project.accentColor,
                    }}
                  >
                    {project.id}
                  </span>
                  <span
                    className="font-accent"
                    style={{
                      padding: '4px 12px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-glass)',
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {project.subtitle}
                  </span>
                </div>
                <span className="font-accent" style={{ fontSize: '0.8rem', color: project.accentColor, fontWeight: 700 }}>
                  ● VERIFIED CASE STUDY
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.3fr 0.7fr',
                  gap: '40px',
                  alignItems: 'center',
                }}
                className="project-grid"
              >
                {/* Left Side Info */}
                <div>
                  <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, marginBottom: '16px' }}>
                    {project.title}
                  </h3>

                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem', marginBottom: '24px' }}>
                    {project.shortDesc}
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

                  <button
                    onClick={() => setModalProject(project)}
                    className="btn-outline-glass"
                    style={{
                      padding: '12px 24px',
                      fontSize: '0.9rem',
                    }}
                  >
                    <Eye size={16} color={project.accentColor} />
                    <span>Inspect Case Study & Scope</span>
                  </button>
                </div>

                {/* Right Side Impact Box */}
                <div
                  style={{
                    padding: '28px',
                    borderRadius: '20px',
                    background: 'rgba(7, 7, 11, 0.8)',
                    border: `1px solid ${project.accentColor}44`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                    boxShadow: `0 10px 30px ${project.accentColor}15`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <TrendingUp size={20} color={project.accentColor} />
                    <span className="font-accent" style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>
                      VERIFIED IMPACT METRICS
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {project.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '16px',
                          borderRadius: '14px',
                          background: 'rgba(0, 0, 0, 0.4)',
                          border: `1px solid ${project.accentColor}33`,
                        }}
                      >
                        <span
                          style={{
                            fontSize: '1.8rem',
                            fontWeight: 900,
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

      {/* Case Study Detail Modal */}
      {modalProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(5, 5, 8, 0.85)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            className="cyber-card"
            style={{
              maxWidth: '750px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '40px',
              background: '#0d0e17',
              borderColor: modalProject.accentColor,
              boxShadow: `0 0 50px ${modalProject.accentColor}40`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span className="font-accent" style={{ color: modalProject.accentColor, fontWeight: 700, fontSize: '0.88rem' }}>
                CASE STUDY INSPECTOR // {modalProject.id}
              </span>
              <button
                onClick={() => setModalProject(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-glass)',
                  color: '#fff',
                  padding: '8px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>{modalProject.title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1.05rem', marginBottom: '28px' }}>
              {modalProject.fullDetails}
            </p>

            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', color: '#fff' }}>
              Key Deliverables & Scope
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
              {modalProject.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    fontSize: '0.92rem',
                    color: '#e2e8f0',
                  }}
                >
                  <CheckCircle2 size={18} color={modalProject.accentColor} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
              <button onClick={() => setModalProject(null)} className="btn-outline-glass" style={{ padding: '12px 24px' }}>
                Close Inspector
              </button>
              <a
                href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon-magenta"
                style={{ padding: '12px 24px' }}
              >
                <span>Discuss Project</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .project-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}
