import React, { useState } from 'react';
import { Phone, Mail, ArrowUpRight, MessageSquare, Copy, Check, Sparkles } from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './Icons';

export default function Contact() {
  const [copiedItem, setCopiedItem] = useState(null);
  const [selectedInquiry, setSelectedInquiry] = useState('Branding & Visual Identity');

  const copyToClipboard = (text, itemKey) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(itemKey);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div
          className="cyber-card"
          style={{
            padding: '60px 40px',
            background: 'linear-gradient(145deg, rgba(20, 21, 33, 0.95), rgba(10, 11, 18, 0.98))',
            borderColor: 'rgba(255, 0, 85, 0.35)',
            boxShadow: '0 20px 60px rgba(255, 0, 85, 0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Ambient Corner Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-120px',
              right: '-120px',
              width: '450px',
              height: '450px',
              background: 'rgba(255, 0, 85, 0.15)',
              filter: 'blur(110px)',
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
            {/* Left Column: Interactive Call to Action */}
            <div>
              <div className="studio-pill" style={{ marginBottom: '20px' }}>
                <MessageSquare size={14} />
                <span>INITIATE CREATIVE COLLABORATION</span>
              </div>

              <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
                Need a designer for your brand, campaign, website, or digital product?
              </h2>

              <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '32px' }}>
                Let's create something memorable together.
              </p>

              {/* Inquiry Type Chips */}
              <div style={{ marginBottom: '32px' }}>
                <span className="font-accent" style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'block', marginBottom: '10px' }}>
                  SELECT INQUIRY SCOPE:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Branding & Visual Identity', 'Brochure & Editorial Print', 'UI/UX Website & App'].map((scope) => (
                    <button
                      key={scope}
                      onClick={() => setSelectedInquiry(scope)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '100px',
                        border: 'none',
                        background: selectedInquiry === scope ? 'rgba(255, 0, 85, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                        border: selectedInquiry === scope ? '1px solid var(--neon-magenta)' : '1px solid var(--border-glass)',
                        color: selectedInquiry === scope ? '#fff' : 'var(--text-muted)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              </div>

              {/* DM LinkedIn Button */}
              <a
                href="https://in.linkedin.com/in/sahil-thakur-441b28270"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon-magenta"
                style={{ padding: '18px 40px', fontSize: '1.05rem' }}
              >
                <LinkedinIcon size={22} />
                <span>DM on LinkedIn ({selectedInquiry})</span>
                <ArrowUpRight size={20} />
              </a>
            </div>

            {/* Right Column: Contact Details Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Phone Card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px 24px',
                  borderRadius: '20px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-glass)',
                }}
              >
                <a
                  href="tel:+917018350836"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '18px',
                    textDecoration: 'none',
                    color: '#fff',
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '16px',
                      background: 'rgba(255, 0, 85, 0.12)',
                      border: '1px solid rgba(255, 0, 85, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Phone size={22} color="#ff0055" />
                  </div>
                  <div>
                    <span className="font-accent" style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                      PHONE CONTACT
                    </span>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2px' }}>+91 70183-50836</h4>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('+917018350836', 'phone')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {copiedItem === 'phone' ? <Check size={14} color="#00dfd8" /> : <Copy size={14} />}
                  <span>{copiedItem === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Email Card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px 24px',
                  borderRadius: '20px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-glass)',
                }}
              >
                <a
                  href="mailto:rajputsahil585@gmail.com"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '18px',
                    textDecoration: 'none',
                    color: '#fff',
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '16px',
                      background: 'rgba(121, 40, 202, 0.12)',
                      border: '1px solid rgba(121, 40, 202, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Mail size={22} color="#7928ca" />
                  </div>
                  <div>
                    <span className="font-accent" style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                      EMAIL ADDRESS
                    </span>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: '2px' }}>rajputsahil585@gmail.com</h4>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard('rajputsahil585@gmail.com', 'email')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {copiedItem === 'email' ? <Check size={14} color="#00dfd8" /> : <Copy size={14} />}
                  <span>{copiedItem === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Social Channels Grid */}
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
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <LinkedinIcon size={20} color="#0077b5" />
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
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <InstagramIcon size={20} color="#e1306c" />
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
          <p>© {new Date().getFullYear()} Sahil Thakur. Neon Cybernetic Creative Studio. All rights reserved.</p>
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
