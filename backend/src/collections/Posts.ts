import type { CollectionConfig, FieldHook } from 'payload';
import { contentBlocks } from './blocks';

// Helper para convertir cualquier título en slug URL limpio
function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD') // Descompone acentos
    .replace(/[\u0300-\u036f]/g, '') // Elimina diacríticos (á -> a)
    .replace(/[^a-z0-9]+/g, '-') // Reemplaza caracteres no alfanuméricos con guiones
    .replace(/^-+|-+$/g, ''); // Quita guiones iniciales o finales
}

// Hook para auto-llenar el slug a partir del título
const formatSlugHook: FieldHook = ({ data, operation, originalDoc, value }) => {
  if (value && typeof value === 'string' && value.trim()) {
    return slugify(value);
  }

  if (operation === 'create' || operation === 'update') {
    const fallbackTitle = data?.title || originalDoc?.title;
    if (fallbackTitle && typeof fallbackTitle === 'string') {
      return slugify(fallbackTitle);
    }
  }

  return value;
};

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    group: 'Blog',
    livePreview: {
      url: ({ data }) => {
        const slug = data?.slug || 'nuevo-blog';
        return `http://localhost:3000/blog/${slug}`;
      },
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  access: {
    read: () => true, // Lectura pública para el frontend
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Título del Artículo / Noticia',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (URL del artículo)',
      hooks: {
        beforeValidate: [formatSlugHook],
      },
      admin: {
        position: 'sidebar',
        description: 'Se autogenera automáticamente con el título si se deja vacío.',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      label: 'Resumen / Extracto (descripción para tarjetas y SEO)',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen Destacada (Hero)',
    },
    {
      name: 'coverImageUrl',
      type: 'text',
      label: 'URL alternativa de imagen (ej: /images/pexels-optlasers-7254467.webp)',
      admin: {
        description: 'Se usa si no se sube un archivo a la galería multimedia.',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Bloques Dinámicos de Contenido',
      labels: {
        singular: 'Bloque de Contenido',
        plural: 'Bloques Dinámicos de Contenido',
      },
      blocks: contentBlocks,
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Contenido Clásico (Texto General)',
      admin: {
        description: 'Opcional si utilizas los Bloques Dinámicos arriba.',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      label: 'Categoría',
      hasMany: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'author',
      type: 'text',
      defaultValue: 'Equipo Stark Supplies',
      label: 'Autor',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
      label: 'Fecha de Publicación',
    },
  ],
};
