import React from 'react';
import { Phone, Mail, ArrowUpRight, MessageSquare } from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './Icons';

export default function Contact() {
  return (
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div
          className="glass-card"
          style={{
            padding: '60px 40px',
            background: 'linear-gradient(135deg, rgba(20, 21, 33, 0.95), rgba(12, 13, 20, 0.98))',
            borderColor: 'rgba(255, 51, 102, 0.3)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '400px',
              height: '400px',
              background: 'rgba(255, 51, 102, 0.15)',
              filter: 'blur(90px)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: '50px',
              alignItems: 'center',
            }}
            className="contact-grid"
          >
            {/* Left Column: CTA & Bio */}
            <div>
              <div className="studio-tag" style={{ marginBottom: '20px' }}>
                <MessageSquare size={16} />
                <span>Get In Touch</span>
              </div>

              <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>
                Need a designer for your brand, campaign, website, or digital product?
              </h2>

              <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '36px' }}>
                Let's create something memorable together.
              </p>

              {/* DM Button */}
              <a
                href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '18px 40px',
                  borderRadius: '100px',
                  background: 'linear-gradient(135deg, #ff3366, #8b5cf6)',
                  color: '#fff',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  boxShadow: '0 10px 30px rgba(255, 51, 102, 0.4)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 51, 102, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 51, 102, 0.4)';
                }}
              >
                <LinkedinIcon size={22} />
                <span>DM on LinkedIn</span>
                <ArrowUpRight size={20} />
              </a>
            </div>

            {/* Right Column: Verified Contact Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Phone Card */}
              <a
                href="tel:+917018350836"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '20px 24px',
                  borderRadius: '18px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-glass)',
                  textDecoration: 'none',
                  color: '#fff',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#ff3366')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-glass)')}
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    background: 'rgba(255, 51, 102, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Phone size={22} color="#ff3366" />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Phone</span>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: '2px' }}>+91 70183-50836</h4>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:rajputsahil585@gmail.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '20px 24px',
                  borderRadius: '18px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-glass)',
                  textDecoration: 'none',
                  color: '#fff',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#8b5cf6')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-glass)')}
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    background: 'rgba(139, 92, 246, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Mail size={22} color="#8b5cf6" />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Email</span>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: '2px' }}>rajputsahil585@gmail.com</h4>
                </div>
              </a>

              {/* Social Channels */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <a
                  href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <LinkedinIcon size={18} color="#0077b5" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight size={16} color="var(--text-dim)" />
                </a>

                <a
                  href="https://www.instagram.com/sahil.thakur.22?igsh=M3g4NzFuMXR2ZWps"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <InstagramIcon size={18} color="#e1306c" />
                    <span>Instagram</span>
                  </div>
                  <ArrowUpRight size={16} color="var(--text-dim)" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div style={{ textAlign: 'center', marginTop: '60px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
          <p>© {new Date().getFullYear()} Sahil Thakur. All rights reserved. Designed for impact.</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
