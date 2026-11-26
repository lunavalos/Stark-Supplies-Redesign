import React from 'react';

export const Icon: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <img
        src="/images/cropped-favicon-fox-192x192.webp"
        alt="Stark Supplies"
        style={{
          width: '28px',
          height: '28px',
          objectFit: 'contain',
        }}
      />
    </div>
  );
};
