import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      id="footer"
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '80px 24px 40px',
        borderTop: '1px solid rgba(167,199,231,0.2)',
      }}
    >
      {/* Top gradient line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          height: 1,
          background: 'linear-gradient(90deg, transparent, #A7C7E7, transparent)',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Main footer content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: 40,
            marginBottom: 60,
          }}
          className="footer-grid"
        >
          {/* Left: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #5B9AC4, #A7C7E7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  color: 'white',
                  fontSize: 18,
                  fontFamily: "'Inter', sans-serif",
                  boxShadow: '0 4px 12px rgba(91,154,196,0.35)',
                }}
              >
                C
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  letterSpacing: '-0.03em',
                }}
              >
                Cera
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.85rem',
                lineHeight: 1.65,
                color: 'rgba(10,22,40,0.5)',
                maxWidth: 260,
              }}
              className="footer-text"
            >
              AI & Data Science Engineer building intelligent systems for the future.
            </p>
          </div>

          {/* Center: Email CTA */}
          <div style={{ textAlign: 'center' }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#5B9AC4',
                marginBottom: 16,
              }}
            >
              Let's Connect
            </p>
            <motion.a
              href="mailto:cera@example.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-glow"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '14px 28px',
                borderRadius: 14,
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 600,
                textDecoration: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              <Mail size={16} />
              cera@example.com
            </motion.a>
          </div>

          {/* Right: Social links */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            {[
              { href: 'https://github.com', icon: <Github size={18} />, label: 'GitHub' },
              { href: 'https://linkedin.com', icon: <Linkedin size={18} />, label: 'LinkedIn' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  padding: '16px 20px',
                  borderRadius: 16,
                  background: 'rgba(255,255,255,0.5)',
                  border: '1px solid rgba(167,199,231,0.35)',
                  backdropFilter: 'blur(12px)',
                  color: '#5B9AC4',
                  textDecoration: 'none',
                  transition: 'all 0.3s cubic-bezier(0.23,1,0.32,1)',
                }}
                className="social-btn"
              >
                {social.icon}
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {social.label}
                </span>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(167,199,231,0.15)', marginBottom: 28 }} />

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.78rem',
              color: 'rgba(10,22,40,0.4)',
              fontWeight: 400,
            }}
            className="footer-text"
          >
            © 2024 Cera. All rights reserved. Built with React & Framer Motion.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 16px',
              borderRadius: 10,
              border: '1px solid rgba(167,199,231,0.35)',
              background: 'rgba(255,255,255,0.5)',
              backdropFilter: 'blur(8px)',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 600,
              color: '#5B9AC4',
              letterSpacing: '-0.01em',
            }}
            className="social-btn"
          >
            <ArrowUp size={14} />
            Back to top
          </motion.button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .footer-grid > div:last-child { justify-content: center !important; }
        }
        .dark .footer-text { color: rgba(232,244,253,0.4) !important; }
        .dark .social-btn {
          background: rgba(8,25,55,0.5) !important;
          border-color: rgba(167,199,231,0.15) !important;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
