import { CollectionConfig } from 'payload';


export const Products: CollectionConfig = {
  slug: 'products',

  fields: [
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
      name : "description",
      type : "textarea",
      localized : true,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'notes',
      type: 'select',
      localized: true,
      hasMany: true,

      options: [
        "woody" , "floral" , "fresh" , "fruity"
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
        name: 'secondaryImage',
        type: 'array',
        fields: [
          {
            name: 'image',
            type: 'upload',
            relationTo: 'media',
          },
        ],
    },

    {
      name: 'size',
      type: 'select',
      options: ['100ml', '200ml', '300ml'],

    },
  ],
}
