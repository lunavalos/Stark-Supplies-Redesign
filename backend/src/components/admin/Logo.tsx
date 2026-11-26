import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem 0' }}>
      <img
        src="/images/stark-supplies-slw-blanco.webp"
        alt="Stark Supplies"
        style={{
          maxHeight: '52px',
          width: 'auto',
          objectFit: 'contain',
        }}
      />
    </div>
  );
};
