import { getPayload } from 'payload';
import config from '../payload.config';

async function seed() {
  console.log('--- SEEDING BLOG DATA ---');
  const payload = await getPayload({ config });

  // 1. Seed Admin User
  const users = await payload.find({
    collection: 'users',
    where: { email: { equals: 'admin@starksupplies.mx' } },
  });

  if (users.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@starksupplies.mx',
        password: 'AdminPassword2025!',
      },
    });
    console.log('Admin user created: admin@starksupplies.mx / AdminPassword2025!');
  } else {
    console.log('Admin user already exists.');
  }

  // 2. Seed Blog Posts
  const blogPosts = [
    {
      title: 'Ventajas del Maquinado CNC de Alta Precisión en la Industria Automotriz',
      slug: 'ventajas-maquinado-cnc-alta-precision-automotriz',
      excerpt: 'Descubre cómo la tecnología computarizada de tornos y centros de mecanizado multieje reduce tolerancias a ±0.005 mm y optimiza tiempos de entrega en autopartes críticas.',
      coverImageUrl: '/images/WhatsApp-Image-2025-01-16-at-11.36.56.webp',
      category: 'Maquinados CNC',
      author: 'Ingeniería Stark Supplies',
      publishedAt: new Date('2025-02-15T10:00:00Z').toISOString(),
      _status: 'published',
    },
    {
      title: 'Normativas Sanitarias y Selección de Acero Inoxidable en Cocinas Industriales',
      slug: 'normativas-sanitarias-acero-inoxidable-cocinas-industriales',
      excerpt: 'Guía esencial para elegir entre acero inoxidable grado 304 y 316 en mobiliario, campanas de extracción y superficies para comedores empresariales y restaurantes.',
      coverImageUrl: '/images/WhatsApp-Image-2025-01-16-at-11.41.20.webp',
      category: 'Cocinas Industriales',
      author: 'Equipo Técnico Stark',
      publishedAt: new Date('2025-02-10T14:30:00Z').toISOString(),
      _status: 'published',
    },
    {
      title: 'Optimización de Suministros Industriales y Reducción de Tiempos Muertos en Planta',
      slug: 'optimizacion-suministros-industriales-reduccion-tiempos-muertos',
      excerpt: 'Estrategias de aprovisionamiento de herramientas de corte, consumibles y tornillería especializada para evitar paros no programados en líneas de manufactura.',
      coverImageUrl: '/images/pexels-optlasers-7254467.webp',
      category: 'Suministros y Equipos',
      author: 'Operaciones Stark Supplies',
      publishedAt: new Date('2025-01-28T09:00:00Z').toISOString(),
      _status: 'published',
    },
  ];

  for (const post of blogPosts) {
    const existing = await payload.find({
      collection: 'posts',
      where: { slug: { equals: post.slug } },
    });

    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'posts',
        data: post,
      });
      console.log(`Created blog post: ${post.title}`);
    } else {
      console.log(`Blog post already exists: ${post.title}`);
    }
  }

  console.log('--- SEED COMPLETED SUCCESSFULLY ---');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
