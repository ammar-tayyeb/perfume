import type { GlobalConfig } from 'payload';


export const HomePage: GlobalConfig = {
  slug: 'home-page',
  fields: [
    {
      name: 'slogan',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'mainVideo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
        name: 'HeroPreloadImage',
        type: 'upload',
        relationTo: 'media',
        required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'selections',
      type: 'array',
      fields: [
        {
          name: 'selectionTitle',
          type: 'text',
          localized: true,
          required : true
        },
        {
          name: 'selectionDes',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required : true
        },
      ],
    },
  ],
}
