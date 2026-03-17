import { useEffect, useRef, useState, FC } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { Sparkles, Zap, Cloud } from 'lucide-react';

const stats = [
  { value: 3, suffix: '+', label: 'AI Projects Built' },
  { value: 92, suffix: '%', label: 'ML Model Accuracy' },
  { value: 3, suffix: '', label: 'Certifications' },
];

const expertise = [
  {
    icon: <Sparkles size={22} />,
    title: 'Machine Learning',
    desc: 'Deep learning architectures, model training, TensorFlow, PyTorch, and end-to-end ML pipelines.',
  },
  {
    icon: <Zap size={22} />,
    title: 'NLP & LLMs',
    desc: 'Natural language processing, transformer models, sentiment analysis, and conversational AI systems.',
  },
  {
    icon: <Cloud size={22} />,
    title: 'Cloud MLOps',
    desc: 'Azure ML, scalable model deployment, CI/CD for ML, and production monitoring strategies.',
  },
];

const Counter: FC<{ value: number; suffix: string; inView: boolean }> = ({ value, suffix, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const duration = 1400;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span className="stat-number gradient-text">
      {count}{suffix}
    </span>
  );
};

const About: FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } },
  };

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#5B9AC4',
            marginBottom: 16,
          }}
        >
          About Me
        </motion.p>

        {/* Large headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(2rem, 5vw, 3.8rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Crafting the future of{' '}
          <span className="gradient-text">intelligent systems</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.05rem',
            fontWeight: 400,
            lineHeight: 1.75,
            color: 'rgba(10,22,40,0.65)',
            maxWidth: 600,
            marginBottom: 64,
          }}
          className="about-text"
        >
          I'm a passionate AI & Data Science Engineer who thrives at the intersection of machine learning,
          natural language processing, and blockchain innovation. I build systems that don't just work —
          they think, learn, and evolve with real-world data.
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 32,
            marginBottom: 80,
          }}
          className="stats-grid"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-card"
              style={{
                padding: '32px 24px',
                borderRadius: 20,
                textAlign: 'center',
              }}
            >
              <Counter value={s.value} suffix={s.suffix} inView={inView} />
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'rgba(10,22,40,0.55)',
                  marginTop: 6,
                }}
                className="stat-label"
              >
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Expertise cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
          }}
          className="expertise-grid"
        >
          {expertise.map((e) => (
            <motion.div
              key={e.title}
              variants={item}
              className="glass-card"
              style={{
                padding: '32px 28px',
                borderRadius: 24,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, rgba(91,154,196,0.2), rgba(167,199,231,0.3))',
                  border: '1px solid rgba(167,199,231,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#5B9AC4',
                  marginBottom: 20,
                }}
              >
                {e.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1rem',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  marginBottom: 10,
                }}
              >
                {e.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  lineHeight: 1.65,
                  color: 'rgba(10,22,40,0.6)',
                  fontWeight: 400,
                }}
                className="about-text"
              >
                {e.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          .expertise-grid { grid-template-columns: 1fr !important; }
        }
        .dark .about-text { color: rgba(232,244,253,0.6) !important; }
        .dark .stat-label { color: rgba(232,244,253,0.5) !important; }
      `}</style>
    </section>
  );
};

export default About;
