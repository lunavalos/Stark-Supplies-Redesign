import React from 'react';

export const metadata = {
  title: 'Stark Supplies Backend API',
  description: 'Payload CMS Backend for Stark Supplies',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#f8fafc' }}>
        {children}
      </body>
    </html>
  );
}
