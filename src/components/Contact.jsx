import React, { useState } from 'react';
import { Phone, Mail, ArrowUpRight, MessageSquare, Copy, Check } from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './Icons';

export default function Contact() {
  const [copiedItem, setCopiedItem] = useState(null);

  const copyToClipboard = (text, itemKey) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(itemKey);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div
          className="luxury-card"
          style={{
            padding: '60px 40px',
            background: 'linear-gradient(145deg, rgba(18, 20, 26, 0.95), rgba(10, 11, 14, 0.98))',
            borderColor: 'var(--border-gold-hover)',
            boxShadow: '0 15px 50px rgba(0, 0, 0, 0.6)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Soft Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '400px',
              height: '400px',
              background: 'rgba(212, 175, 55, 0.08)',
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
            {/* Left Narrative */}
            <div>
              <div className="luxury-tag" style={{ marginBottom: '20px' }}>
                <MessageSquare size={14} />
                <span>INITIATE COLLABORATION</span>
              </div>

              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
                  fontWeight: 800,
                  marginBottom: '16px',
                  lineHeight: 1.25,
                  letterSpacing: '-0.02em',
                }}
              >
                Need a designer for your brand, campaign, website, or digital product?
              </h2>

              <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', lineHeight: 1.6, marginBottom: '32px' }}>
                Let's create something memorable together.
              </p>

              {/* Direct LinkedIn DM CTA */}
              <a
                href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                style={{ padding: '16px 36px', fontSize: '1rem' }}
              >
                <LinkedinIcon size={20} color="#0a0b0e" />
                <span>DM on LinkedIn</span>
                <ArrowUpRight size={18} />
              </a>
            </div>

            {/* Right Contact Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Phone Item */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 22px',
                  borderRadius: '16px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-glass)',
                  gap: '16px',
                }}
              >
                <a
                  href="tel:+917018350836"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textDecoration: 'none',
                    color: '#fff',
                    minWidth: 0,
                  }}
                >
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
                      flexShrink: 0,
                    }}
                  >
                    <Phone size={20} color="var(--gold-champagne)" />
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                      PHONE
                    </span>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '2px', whiteSpace: 'nowrap' }}>
                      +91 70183-50836
                    </h4>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('+917018350836', 'phone')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexShrink: 0,
                  }}
                >
                  {copiedItem === 'phone' ? <Check size={14} color="var(--gold-champagne)" /> : <Copy size={14} />}
                  <span>{copiedItem === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Email Item */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 22px',
                  borderRadius: '16px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-glass)',
                  gap: '16px',
                }}
              >
                <a
                  href="mailto:rajputsahil585@gmail.com"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textDecoration: 'none',
                    color: '#fff',
                    minWidth: 0,
                  }}
                >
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
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={20} color="var(--gold-champagne)" />
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                      EMAIL
                    </span>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '2px', wordBreak: 'break-all' }}>
                      rajputsahil585@gmail.com
                    </h4>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('rajputsahil585@gmail.com', 'email')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexShrink: 0,
                  }}
                >
                  {copiedItem === 'email' ? <Check size={14} color="var(--gold-champagne)" /> : <Copy size={14} />}
                  <span>{copiedItem === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Social Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <a
                  href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <LinkedinIcon size={18} color="var(--gold-champagne)" />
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
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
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

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: '60px', color: 'var(--text-dim)', fontSize: '0.88rem' }}>
          <p>© {new Date().getFullYear()} Sahil Thakur. Visual Branding & Creative Studio.</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
        }
      `}</style>
    </section>
  );
}
