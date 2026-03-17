import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Link, BarChart3 } from 'lucide-react';
import TiltCard from './TiltCard';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  metric?: string;
  metricLabel?: string;
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'AI Mental Health Chatbot',
    description:
      'An NLP-powered conversational AI that provides empathetic mental health support. Trained on therapy transcripts using transformer models for context-aware dialogue with high accuracy.',
    tags: ['NLP', 'TensorFlow', 'Python', 'Transformers', 'Flask'],
    icon: <Brain size={24} />,
    metric: '92%',
    metricLabel: 'Accuracy',
    color: '#5B9AC4',
  },
  {
    id: 2,
    title: 'Blockchain E-Voting System',
    description:
      'A decentralized, fraud-proof e-voting platform combining Ethereum smart contracts with facial recognition biometrics for identity verification and tamper-resistant ballot recording.',
    tags: ['Solidity', 'Ethereum', 'OpenCV', 'Web3.js', 'React'],
    icon: <Link size={24} />,
    metric: '100%',
    metricLabel: 'Tamper-proof',
    color: '#7EB3D8',
  },
  {
    id: 3,
    title: 'Tableau Voter Dashboard',
    description:
      'An interactive data visualization platform providing real-time election analytics, demographic breakdowns, and predictive voter turnout modeling with live data integration.',
    tags: ['Tableau', 'Python', 'Pandas', 'SQL', 'Data Analysis'],
    icon: <BarChart3 size={24} />,
    metric: '10K+',
    metricLabel: 'Data Points',
    color: '#A7C7E7',
  },
];

const ProjectCard: React.FC<{ project: Project; index: number; inView: boolean }> = ({
  project,
  index,
  inView,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      <TiltCard>
        <div
          className="glass-card"
          style={{
            padding: '36px 32px',
            borderRadius: 28,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background glow accent */}
          <div
            style={{
              position: 'absolute',
              top: -40,
              right: -40,
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${project.color}22, transparent)`,
              pointerEvents: 'none',
            }}
          />

          {/* Icon + Metric row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                background: `linear-gradient(135deg, ${project.color}33, ${project.color}55)`,
                border: `1px solid ${project.color}44`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: project.color,
              }}
            >
              {project.icon}
            </div>

            {project.metric && (
              <div style={{ textAlign: 'right' }}>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1.5rem',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    color: project.color,
                    lineHeight: 1,
                  }}
                >
                  {project.metric}
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    color: 'rgba(10,22,40,0.45)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                  className="metric-label"
                >
                  {project.metricLabel}
                </p>
              </div>
            )}
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.2rem',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              marginBottom: 12,
              lineHeight: 1.3,
            }}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.875rem',
              lineHeight: 1.7,
              color: 'rgba(10,22,40,0.6)',
              marginBottom: 28,
              flex: 1,
            }}
            className="card-desc"
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>

        </div>
      </TiltCard>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="projects"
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
            Featured Work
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
            Projects that <span className="gradient-text">define impact</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: 'rgba(10,22,40,0.55)',
              maxWidth: 500,
              margin: '0 auto',
              lineHeight: 1.65,
            }}
            className="about-text"
          >
            Each project is engineered with precision — solving real problems through the power of AI.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
          }}
          className="projects-grid"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 600px) and (max-width: 900px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        .dark .metric-label { color: rgba(232,244,253,0.45) !important; }
        .dark .card-desc { color: rgba(232,244,253,0.6) !important; }
        .dark .about-text { color: rgba(232,244,253,0.55) !important; }
      `}</style>
    </section>
  );
};

export default Projects;
