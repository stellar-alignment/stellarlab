import React from 'react';

/**
 * Subtle React Bits-style Soft Aurora ambient layer for dark obsidian canvas.
 */
export const SoftAurora: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      <div
        className="animate-aurora absolute -top-36 -left-24 w-[44rem] h-[44rem] rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(109, 40, 217, 0.16) 0%, rgba(79, 70, 229, 0.07) 45%, transparent 75%)',
        }}
      />
      <div
        className="animate-aurora absolute top-1/3 -right-28 w-[40rem] h-[40rem] rounded-full blur-3xl opacity-45"
        style={{
          animationDelay: '-7s',
          background:
            'radial-gradient(circle, rgba(14, 165, 233, 0.10) 0%, rgba(20, 184, 166, 0.04) 45%, transparent 75%)',
        }}
      />
      <div
        className="animate-aurora absolute -bottom-32 left-1/3 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-40"
        style={{
          animationDelay: '-13s',
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(139, 92, 246, 0.05) 50%, transparent 75%)',
        }}
      />
    </div>
  );
};
