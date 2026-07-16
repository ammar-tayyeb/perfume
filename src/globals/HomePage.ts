import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  fields: [
    {
      name: 'slogan',
      type: 'text',
      required: true,
      localized : true,
    },
    {
        name : "mainImage",
        type : "upload",
        relationTo : "media",
        required : true,
    },
    {
        name : 'subtitle',
        type : 'text',
        localized : true,
    },
    {
        name : 'Body',
        type : 'richText',
        localized : true,
    },

  ],
}
