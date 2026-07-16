import { CollectionConfig } from 'payload'
export const Products: CollectionConfig = {
  slug: 'products',

  fields: [
    {
      name: 'id',
      type: 'text',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'subtitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      localized: true,

      options: [],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'notes',
      type: 'select',
      options: [],
      hasMany: true,
      localized: true,
    },
  ],
}
