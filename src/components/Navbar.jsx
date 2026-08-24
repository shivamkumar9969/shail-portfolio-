import React, { useState, useEffect } from 'react';
import { Palette, Menu, X, ArrowUpRight, Sparkles, Activity } from 'lucide-react';
import { LinkedinIcon } from './Icons';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '14px 0' : '24px 0',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        background: scrolled ? 'rgba(7, 7, 11, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 0, 85, 0.15)' : '1px solid transparent',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Studio Logo */}
        <a
          href="#hero"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            color: '#fff',
            fontWeight: 800,
            fontSize: '1.35rem',
            fontFamily: 'var(--font-heading)',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #ff0055, #7928ca)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(255, 0, 85, 0.5)',
            }}
          >
            <Palette size={22} color="#fff" />
          </div>
          <span>
            SAHIL <span style={{ color: 'var(--neon-magenta)', fontWeight: 400 }}>STUDIO</span>
          </span>
        </a>

        {/* Studio Status Badge */}
        <div
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '100px',
            background: 'rgba(255, 0, 85, 0.08)',
            border: '1px solid rgba(255, 0, 85, 0.25)',
            fontSize: '0.8rem',
            color: 'var(--neon-magenta)',
            fontFamily: 'var(--font-accent)',
            fontWeight: 600,
          }}
        >
          <Activity size={14} className="animate-pulse" />
          <span>STUDIO OPEN FOR BRAND & UI/UX COLLABORATION</span>
        </div>

        {/* Navigation Links */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '30px',
          }}
          className="desktop-nav"
        >
          {[
            { label: 'Selected Work', href: '#work' },
            { label: 'About', href: '#about' },
            { label: 'Philosophy', href: '#philosophy' },
            { label: 'Skills', href: '#skills' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              style={{
                color: 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: '0.92rem',
                fontWeight: 600,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.target.style.color = '#ff0055')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <a
            href="https://in.linkedin.com/in/sahil-thakur-441b28270"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-magenta"
            style={{
              padding: '10px 22px',
              fontSize: '0.88rem',
            }}
          >
            <span>Let's Work Together</span>
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Drawer Toggle */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-glass)',
              color: '#fff',
              padding: '8px',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'none',
            }}
            className="mobile-toggle"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenu && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(7, 7, 11, 0.98)',
            borderBottom: '1px solid rgba(255, 0, 85, 0.2)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          {[
            { label: 'Selected Work', href: '#work' },
            { label: 'About', href: '#about' },
            { label: 'Philosophy', href: '#philosophy' },
            { label: 'Skills', href: '#skills' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenu(false)}
              style={{
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: 600,
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 920px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}
