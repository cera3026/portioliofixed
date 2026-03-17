import { useRef, FC } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Zap } from 'lucide-react';

const experiences = [
  {
    role: 'Machine Learning Intern',
    company: 'Sify Technologies',
    period: 'Jun 2024 – Aug 2024',
    location: 'Chennai, India',
    description:
      'Engineered a real-time object detection pipeline using YOLO (You Only Look Once) deep learning architecture for industrial surveillance. Achieved 89% detection accuracy on custom dataset with edge-deployment optimizations.',
    highlights: [
      'Built YOLO-based real-time object detection system',
      'Achieved 89% model accuracy on custom dataset',
      'Deployed on edge hardware with optimized inference',
      'Collaborated with cross-functional teams on data pipeline',
    ],
    tags: ['YOLO', 'PyTorch', 'OpenCV', 'Python', 'Edge AI'],
    color: '#5B9AC4',
  },
];

const Experience: FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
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
          Experience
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
            marginBottom: 72,
          }}
        >
          Where I've <span className="gradient-text">made an impact</span>
        </motion.h2>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.3, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: 'absolute',
              left: 27,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(to bottom, #A7C7E7, rgba(167,199,231,0.1))',
              transformOrigin: 'top',
              borderRadius: 2,
            }}
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.35 + index * 0.2, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              style={{
                display: 'flex',
                gap: 32,
                marginBottom: 40,
                paddingLeft: 0,
              }}
            >
              {/* Timeline dot */}
              <div style={{ position: 'relative', flexShrink: 0, width: 56 }}>
                <motion.div
                  animate={inView ? { scale: [0.5, 1.2, 1] } : {}}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: 'linear-gradient(135deg, #5B9AC4, #A7C7E7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: '0 8px 24px rgba(91,154,196,0.4)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <Briefcase size={22} />
                </motion.div>
              </div>

              {/* Content card */}
              <div
                className="glass-card"
                style={{
                  flex: 1,
                  padding: '36px 36px',
                  borderRadius: 28,
                }}
              >
                {/* Role + Meta */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 20,
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        marginBottom: 4,
                      }}
                    >
                      {exp.role}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: '#5B9AC4',
                      }}
                    >
                      {exp.company}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Calendar size={13} style={{ color: '#A7C7E7' }} />
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          color: 'rgba(10,22,40,0.55)',
                        }}
                        className="meta-text"
                      >
                        {exp.period}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={13} style={{ color: '#A7C7E7' }} />
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          color: 'rgba(10,22,40,0.55)',
                        }}
                        className="meta-text"
                      >
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9rem',
                    lineHeight: 1.75,
                    color: 'rgba(10,22,40,0.65)',
                    marginBottom: 24,
                  }}
                  className="card-desc"
                >
                  {exp.description}
                </p>

                {/* Highlights */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                  {exp.highlights.map((h) => (
                    <div key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Zap
                        size={14}
                        style={{
                          color: '#5B9AC4',
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.85rem',
                          fontWeight: 500,
                          color: 'rgba(10,22,40,0.7)',
                          lineHeight: 1.5,
                        }}
                        className="highlight-text"
                      >
                        {h}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .dark .meta-text { color: rgba(232,244,253,0.5) !important; }
        .dark .card-desc { color: rgba(232,244,253,0.6) !important; }
        .dark .highlight-text { color: rgba(232,244,253,0.7) !important; }
      `}</style>
    </section>
  );
};

export default Experience;
