import { FC } from 'react';

interface BackgroundProps {
  darkMode: boolean;
}

const Background: FC<BackgroundProps> = ({ darkMode }) => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* Main gradient base */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: darkMode
            ? 'radial-gradient(ellipse at 20% 20%, #0d1e3a 0%, #040d1a 70%)'
            : 'radial-gradient(ellipse at 20% 10%, #e8f4fd 0%, #f0f7ff 70%)',
          transition: 'background 0.5s ease',
        }}
      />

      {/* Blob 1 */}
      <div
        className="blob"
        style={{
          position: 'absolute',
          top: '-10%',
          right: '10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: darkMode
            ? 'radial-gradient(circle, rgba(91,154,196,0.3), transparent)'
            : 'radial-gradient(circle, #A7C7E7, transparent)',
        }}
      />

      {/* Blob 2 */}
      <div
        className="blob blob-delay-1"
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-5%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: darkMode
            ? 'radial-gradient(circle, rgba(30,80,150,0.35), transparent)'
            : 'radial-gradient(circle, #C9DCF0, transparent)',
        }}
      />

      {/* Blob 3 */}
      <div
        className="blob blob-delay-2"
        style={{
          position: 'absolute',
          top: '40%',
          right: '-10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: darkMode
            ? 'radial-gradient(circle, rgba(60,120,200,0.2), transparent)'
            : 'radial-gradient(circle, #bfd8f0, transparent)',
        }}
      />

      {/* Subtle grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(167,199,231,${darkMode ? '0.04' : '0.12'}) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(167,199,231,${darkMode ? '0.04' : '0.12'}) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
};

export default Background;
