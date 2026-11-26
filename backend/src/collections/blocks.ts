import type { Block } from 'payload';

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: {
    singular: 'Texto Enriquecido',
    plural: 'Textos Enriquecidos',
  },
  fields: [
    {
      name: 'content',
      type: 'richText',
      label: 'Contenido',
      required: true,
    },
  ],
};

export const ImageTextBlock: Block = {
  slug: 'imageText',
  labels: {
    singular: 'Sección de Imagen y Texto',
    plural: 'Secciones de Imagen y Texto',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Título de la Sección',
    },
    {
      name: 'text',
      type: 'richText',
      label: 'Texto descriptivo',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen',
      required: true,
    },
    {
      name: 'imagePosition',
      type: 'select',
      defaultValue: 'left',
      label: 'Posición de la Imagen',
      options: [
        { label: 'Izquierda', value: 'left' },
        { label: 'Derecha', value: 'right' },
      ],
    },
  ],
};

export const CtaBlock: Block = {
  slug: 'cta',
  labels: {
    singular: 'Llamado a la Acción (CTA)',
    plural: 'Llamados a la Acción (CTA)',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Título del CTA',
      defaultValue: '¿Requieres una solución especializada para tu empresa?',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descripción / Subtítulo',
      defaultValue: 'Nuestro equipo de ingenieros y especialistas está listo para asesorarte en tu proyecto.',
    },
    {
      name: 'buttonText',
      type: 'text',
      label: 'Texto del Botón',
      defaultValue: 'Contactar a Planta',
      required: true,
    },
    {
      name: 'buttonLink',
      type: 'text',
      label: 'Enlace del Botón',
      defaultValue: '/contacto',
      required: true,
    },
  ],
};

export const FeaturesBlock: Block = {
  slug: 'features',
  labels: {
    singular: 'Características (Features)',
    plural: 'Características (Features)',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Título del Bloque',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Lista de Características',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Título / Característica',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Detalle o Beneficio',
          required: true,
        },
      ],
    },
  ],
};

export const FaqBlock: Block = {
  slug: 'faq',
  labels: {
    singular: 'Preguntas Frecuentes (FAQ)',
    plural: 'Preguntas Frecuentes (FAQ)',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Título de la Sección de Preguntas',
      defaultValue: 'Preguntas Frecuentes',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Preguntas y Respuestas',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'question',
          type: 'text',
          label: 'Pregunta',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          label: 'Respuesta',
          required: true,
        },
      ],
    },
  ],
};

export const contentBlocks: Block[] = [
  RichTextBlock,
  ImageTextBlock,
  CtaBlock,
  FeaturesBlock,
  FaqBlock,
];
