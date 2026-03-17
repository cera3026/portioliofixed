import { useRef, FC } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award } from 'lucide-react';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  year: string;
  color: string;
  icon: string;
  badge: string;
}

const certifications: Certification[] = [
  {
    id: 1,
    title: 'IBM Data Science Professional',
    issuer: 'IBM / Coursera',
    year: '2024',
    color: '#054ADA',
    icon: '🔬',
    badge: 'IBM',
  },
  {
    id: 2,
    title: 'Azure Machine Learning',
    issuer: 'Microsoft Azure',
    year: '2024',
    color: '#0078D4',
    icon: '☁️',
    badge: 'AZ',
  },
  {
    id: 3,
    title: 'Google Analytics Certified',
    issuer: 'Google',
    year: '2023',
    color: '#34A853',
    icon: '📊',
    badge: 'GA',
  },
];

const CertCard: FC<{ cert: Certification; index: number; inView: boolean }> = ({
  cert,
  index,
  inView,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -6 }}
    >
      <div
        className="glass-card"
        style={{
          padding: '36px 32px',
          borderRadius: 28,
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        {/* Background accent */}
        <div
          style={{
            position: 'absolute',
            bottom: -50,
            right: -50,
            width: 180,
            height: 180,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${cert.color}18, transparent)`,
            pointerEvents: 'none',
          }}
        />

        {/* Badge + Year */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 18,
              background: `linear-gradient(135deg, ${cert.color}22, ${cert.color}44)`,
              border: `1px solid ${cert.color}33`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
            }}
          >
            {cert.icon}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(167,199,231,0.2)',
              border: '1px solid rgba(167,199,231,0.35)',
              borderRadius: 999,
              padding: '4px 12px',
            }}
          >
            <Award size={12} style={{ color: '#5B9AC4' }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#5B9AC4',
                letterSpacing: '0.06em',
              }}
            >
              {cert.year}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.05rem',
            fontWeight: 800,
            letterSpacing: '-0.025em',
            lineHeight: 1.35,
            marginBottom: 8,
          }}
        >
          {cert.title}
        </h3>

        {/* Issuer */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.82rem',
            fontWeight: 600,
            color: cert.color,
            marginBottom: 24,
          }}
        >
          {cert.issuer}
        </p>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: 'rgba(167,199,231,0.2)',
            marginBottom: 20,
          }}
        />

        {/* Verified row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#34D399',
                boxShadow: '0 0 8px rgba(52,211,153,0.5)',
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.72rem',
                fontWeight: 600,
                color: '#34D399',
                letterSpacing: '0.04em',
              }}
            >
              Verified
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Certifications: FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="certifications"
      ref={ref}
      style={{
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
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
            Credentials
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Certified <span className="gradient-text">expertise</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: 'rgba(10,22,40,0.55)',
              maxWidth: 480,
              margin: '0 auto',
              lineHeight: 1.65,
            }}
            className="about-text"
          >
            Industry-recognized certifications validating deep technical depth.
          </motion.p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
          }}
          className="certs-grid"
        >
          {certifications.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="glass-card"
          style={{
            marginTop: 48,
            padding: '32px 40px',
            borderRadius: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 800,
                fontSize: '1.1rem',
                letterSpacing: '-0.02em',
                marginBottom: 4,
              }}
            >
              Continuously learning & growing
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.85rem',
                color: 'rgba(10,22,40,0.55)',
                fontWeight: 400,
              }}
              className="about-text"
            >
              Always pursuing the next frontier in AI and data science.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {['IBM', 'Microsoft', 'Google'].map((brand) => (
              <div
                key={brand}
                style={{
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: 'rgba(167,199,231,0.2)',
                  border: '1px solid rgba(167,199,231,0.3)',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#5B9AC4',
                  letterSpacing: '0.04em',
                }}
              >
                {brand}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .certs-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 600px) and (max-width: 900px) {
          .certs-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        .dark .about-text { color: rgba(232,244,253,0.55) !important; }
      `}</style>
    </section>
  );
};

export default Certifications;
