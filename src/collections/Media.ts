import type { CollectionConfig } from 'payload'

import { createFolderField, createTagField } from 'payload'
import { cmsWriter } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    // App users must not upload or delete media
    create: cmsWriter,
    update: cmsWriter,
    delete: cmsWriter,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  upload: true,
}
