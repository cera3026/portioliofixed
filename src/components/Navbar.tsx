import { useState, useEffect, FC, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Moon, Sun, Menu, X } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
];

const Navbar: FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '12px 0' : '20px 0',
        transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      <div
        className={scrolled ? 'glass' : ''}
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderRadius: scrolled ? 16 : 0,
          transition: 'all 0.4s ease',
        }}
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #5B9AC4, #A7C7E7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              color: 'white',
              fontSize: 16,
              fontFamily: "'Inter', sans-serif",
              boxShadow: '0 4px 12px rgba(91,154,196,0.4)',
            }}
          >
            C
          </div>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 800,
                fontSize: '1.05rem',
                color: darkMode ? '#e8f4fd' : '#0a1628',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              Ceralaathan Gnanaprakash
            </span>
            <a
              href="mailto:cera3018@gmail.com"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#5B9AC4',
                textDecoration: 'none',
              }}
            >
              Contact Me (cera3018@gmail.com)
            </a>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
          className="hidden-mobile"
        >
          {navLinks.map((link) => (
            <motion.button
              key={link.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo(link.href)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px 14px',
                borderRadius: 10,
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 500,
                color: darkMode ? 'rgba(232,244,253,0.8)' : 'rgba(10,22,40,0.75)',
                transition: 'all 0.2s ease',
                letterSpacing: '-0.01em',
              }}
              onMouseEnter={(e) => {
                const btn = e.currentTarget;
                btn.style.background = 'rgba(167,199,231,0.2)';
                btn.style.color = darkMode ? '#A7C7E7' : '#5B9AC4';
              }}
              onMouseLeave={(e) => {
                const btn = e.currentTarget;
                btn.style.background = 'none';
                btn.style.color = darkMode ? 'rgba(232,244,253,0.8)' : 'rgba(10,22,40,0.75)';
              }}
            >
              {link.label}
            </motion.button>
          ))}

          {/* Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 8 }}>
            <NavIconBtn href="https://github.com/cera3026" icon={<Github size={17} />} darkMode={darkMode} />
            <NavIconBtn href="https://www.linkedin.com/in/ceralaathan-gnanaprakash-b5b47823b" icon={<Linkedin size={17} />} darkMode={darkMode} />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDarkMode(!darkMode)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                border: `1px solid ${darkMode ? 'rgba(167,199,231,0.2)' : 'rgba(91,154,196,0.25)'}`,
                background: darkMode ? 'rgba(10,30,60,0.5)' : 'rgba(255,255,255,0.6)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: darkMode ? '#A7C7E7' : '#5B9AC4',
                backdropFilter: 'blur(8px)',
              }}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile hamburger */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none',
            width: 36,
            height: 36,
            borderRadius: 10,
            border: `1px solid rgba(167,199,231,0.3)`,
            background: 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#5B9AC4',
          }}
          className="mobile-only"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass"
          style={{
            maxWidth: 1100,
            margin: '8px auto 0',
            borderRadius: 16,
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '10px 14px',
                borderRadius: 10,
                textAlign: 'left',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 500,
                color: darkMode ? '#e8f4fd' : '#0a1628',
              }}
            >
              {link.label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: 8, paddingTop: 8 }}>
            <NavIconBtn href="https://github.com/cera3026" icon={<Github size={17} />} darkMode={darkMode} />
            <NavIconBtn href="https://www.linkedin.com/in/ceralaathan-gnanaprakash-b5b47823b" icon={<Linkedin size={17} />} darkMode={darkMode} />
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                border: '1px solid rgba(167,199,231,0.3)',
                background: 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#5B9AC4',
              }}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-only { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
};

const NavIconBtn: FC<{ href: string; icon: ReactNode; darkMode: boolean }> = ({ href, icon, darkMode }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    style={{
      width: 36,
      height: 36,
      borderRadius: 10,
      border: `1px solid ${darkMode ? 'rgba(167,199,231,0.2)' : 'rgba(91,154,196,0.25)'}`,
      background: darkMode ? 'rgba(10,30,60,0.5)' : 'rgba(255,255,255,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: darkMode ? '#A7C7E7' : '#5B9AC4',
      textDecoration: 'none',
      backdropFilter: 'blur(8px)',
    }}
  >
    {icon}
  </motion.a>
);

export default Navbar;
