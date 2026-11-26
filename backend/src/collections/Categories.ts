import type { CollectionConfig, FieldHook } from 'payload';

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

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

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Blog',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Nombre de la Categoría',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (identificador URL)',
      hooks: {
        beforeValidate: [formatSlugHook],
      },
      admin: {
        description: 'Se autogenera automáticamente con el nombre.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descripción (opcional)',
    },
  ],
};
