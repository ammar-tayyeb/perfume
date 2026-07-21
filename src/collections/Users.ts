import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
  name: 'role',
  type: 'select',
  options: ['admin', 'customer'],
  defaultValue: 'customer',
  required: true,
  saveToJWT: true, // ✅ هذا يحط الـ role داخل الـ token
}
  ],
  
}
