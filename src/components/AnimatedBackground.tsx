import React from 'react';

export const AnimatedBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background:
          'radial-gradient(ellipse 70% 45% at 50% -10%, rgba(27, 94, 60, 0.08), transparent 70%)',
      }}
    />
  );
};
