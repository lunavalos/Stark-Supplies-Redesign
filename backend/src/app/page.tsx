import Link from 'next/link';

export default function BackendHome() {
  return (
    <div style={{
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '4rem 2rem',
      maxWidth: '800px',
      margin: '0 auto',
      color: '#0f172a'
    }}>
      <div style={{
        display: 'inline-block',
        padding: '0.4rem 1rem',
        borderRadius: '9999px',
        backgroundColor: '#e0f2fe',
        color: '#0369a1',
        fontWeight: 600,
        fontSize: '0.875rem',
        marginBottom: '1.5rem'
      }}>
        Payload CMS 3.x Backend • Stark Supplies
      </div>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', color: '#1B578E' }}>
        Stark Supplies Backend API
      </h1>
      <p style={{ fontSize: '1.125rem', color: '#475569', lineHeight: 1.6, marginBottom: '2rem' }}>
        Servidor backend desacoplado que gestiona el contenido del sitio web (servicios, maquinados CNC, páginas dinámicas, marcas aliadas y solicitudes de cotización).
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <a
          href="/admin"
          style={{
            backgroundColor: '#1B578E',
            color: '#ffffff',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: 600
          }}
        >
          Ir al Panel Admin Payload →
        </a>
        <a
          href="/api/services"
          style={{
            backgroundColor: '#F9B233',
            color: '#0f172a',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: 600
          }}
        >
          API REST: /api/services →
        </a>
      </div>

      <div style={{ marginTop: '3rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Colecciones disponibles:</h3>
        <ul style={{ color: '#475569', lineHeight: 1.8 }}>
          <li><code>/api/services</code> - Servicios (Maquinado CNC, Cocinas Industriales, Materiales, EPP)</li>
          <li><code>/api/pages</code> - Páginas (Inicio, Nosotros, Contacto, Aviso de Privacidad)</li>
          <li><code>/api/partners</code> - Marcas y clientes aliados</li>
          <li><code>/api/inquiries</code> - Mensajes de contacto y cotizaciones</li>
          <li><code>/api/subscribers</code> - Suscriptores a newsletter</li>
        </ul>
      </div>
    </div>
  );
}
