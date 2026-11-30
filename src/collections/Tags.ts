import type { CollectionConfig } from 'payload'
import { cmsReader, cmsWriter } from '../access/roles'

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: {
    useAsTitle: 'name',
  },
  access: { read: cmsReader, create: cmsWriter, update: cmsWriter, delete: cmsWriter },
  tags: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
