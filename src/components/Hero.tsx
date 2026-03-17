import { useRef, FC } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Brain, Cpu, CloudLightning } from 'lucide-react';
import TiltCard from './TiltCard';

const skills = [
  { icon: <Brain size={18} />, label: 'Machine Learning' },
  { icon: <Cpu size={18} />, label: 'NLP & LLMs' },
  { icon: <CloudLightning size={18} />, label: 'Cloud MLOps' },
];

const Hero: FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const scrollDown = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 100,
        paddingBottom: 60,
      }}
    >
      <motion.div
        style={{ y, opacity }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            padding: '0 24px',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 60,
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left: Text content */}
          <div style={{ zIndex: 1 }}>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(167,199,231,0.25)',
                border: '1px solid rgba(167,199,231,0.5)',
                borderRadius: 999,
                padding: '6px 16px',
                marginBottom: 28,
                backdropFilter: 'blur(8px)',
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #5B9AC4, #A7C7E7)',
                  boxShadow: '0 0 8px rgba(91,154,196,0.6)',
                }}
              />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#5B9AC4',
                }}
              >
                Open to Opportunities
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
                fontWeight: 900,
                lineHeight: 1.04,
                letterSpacing: '-0.04em',
                marginBottom: 20,
              }}
            >
              <span className="gradient-text">AI & Data</span>
              <br />
              <span style={{ color: 'inherit' }}>Science</span>
              <br />
              <span style={{ color: 'inherit' }}>Engineer</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.65,
                color: 'rgba(10,22,40,0.6)',
                maxWidth: 520,
                marginBottom: 40,
              }}
              className="subheading-color"
            >
              I'm <strong style={{ color: '#5B9AC4', fontWeight: 700 }}>Ceralaathan Gnanaprakash</strong>, 
              building intelligent systems using{' '}
              <strong style={{ color: '#5B9AC4', fontWeight: 600 }}>ML</strong>,{' '}
              <strong style={{ color: '#5B9AC4', fontWeight: 600 }}>NLP</strong>, and{' '}
              <strong style={{ color: '#5B9AC4', fontWeight: 600 }}>Blockchain</strong>.
              Turning complex data into scalable, real-world solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
            >
              <motion.button
                className="btn-glow"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '14px 32px',
                  borderRadius: 14,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                }}
              >
                View Projects
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="mailto:cera3018@gmail.com"
                style={{
                  padding: '14px 32px',
                  borderRadius: 14,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  background: 'rgba(255,255,255,0.6)',
                  border: '1px solid rgba(167,199,231,0.5)',
                  backdropFilter: 'blur(12px)',
                  color: '#5B9AC4',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                Contact Me
              </motion.a>
            </motion.div>
          </div>

          {/* Right: Floating glass skill card */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            className="floating hero-card"
          >
            <TiltCard>
              <div
                className="glass-card pulse-glow"
                style={{
                  padding: '36px 32px',
                  borderRadius: 28,
                  minWidth: 260,
                }}
              >
                {/* Card header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      background: 'linear-gradient(135deg, #5B9AC4, #A7C7E7)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      boxShadow: '0 8px 20px rgba(91,154,196,0.35)',
                    }}
                  >
                    <Brain size={22} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '0.9rem', fontFamily: "'Inter', sans-serif", letterSpacing: '-0.02em' }}>
                      Core Skills
                    </p>
                    <p style={{ fontSize: '0.72rem', color: '#5B9AC4', fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                      AI Specialist
                    </p>
                  </div>
                </div>

                {/* Skills list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {skills.map((skill, i) => (
                    <motion.div
                      key={skill.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.12, duration: 0.5 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '10px 14px',
                        borderRadius: 12,
                        background: 'rgba(167,199,231,0.15)',
                        border: '1px solid rgba(167,199,231,0.25)',
                      }}
                    >
                      <span style={{ color: '#5B9AC4' }}>{skill.icon}</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '0.85rem', letterSpacing: '-0.01em' }}>
                        {skill.label}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Mini stat */}
                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 20,
                    borderTop: '1px solid rgba(167,199,231,0.2)',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  {[{ n: '3+', l: 'Projects' }, { n: '92%', l: 'ML Accuracy' }, { n: '3', l: 'Certs' }].map((s) => (
                    <div key={s.l} style={{ textAlign: 'center' }}>
                      <p style={{ fontWeight: 800, fontSize: '1.1rem', color: '#5B9AC4', letterSpacing: '-0.03em', fontFamily: "'Inter', sans-serif" }}>
                        {s.n}
                      </p>
                      <p style={{ fontSize: '0.68rem', color: 'rgba(10,22,40,0.5)', fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                        {s.l}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        onClick={scrollDown}
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#A7C7E7',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
        aria-label="Scroll down"
      >
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
          Scroll
        </span>
        <ChevronDown size={18} />
      </motion.button>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-card { display: none; }
          .subheading-color { color: rgba(10,22,40,0.65) !important; }
        }
        .dark .subheading-color { color: rgba(232,244,253,0.6) !important; }
      `}</style>
    </section>
  );
};

export default Hero;
