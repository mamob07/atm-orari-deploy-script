import type { CollectionConfig } from 'payload'
import { cmsReader, cmsWriter } from '../access/roles'

export const Folders: CollectionConfig = {
  slug: 'folders',
  admin: {
    useAsTitle: 'name',
  },
  access: { read: cmsReader, create: cmsWriter, update: cmsWriter, delete: cmsWriter },
  folders: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
