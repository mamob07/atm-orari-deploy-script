import type { CollectionConfig } from 'payload'

/**
 * Generated timetable data, split into fixed buckets (see `bucketOf`) so each
 * document stays small. Written only by the nightly `importGtfs` job; every
 * import writes a new `version` and the dataset global points to the active one.
 */
export const TimetableChunks: CollectionConfig = {
  slug: 'timetable-chunks',
  labels: { singular: 'Blocco orari', plural: 'Blocchi orari' },
  admin: {
    group: 'Orari ATM',
    hidden: true,
    useAsTitle: 'version',
    defaultColumns: ['version', 'bucket', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    { name: 'version', type: 'text', required: true, index: true },
    { name: 'bucket', type: 'number', required: true, index: true },
    { name: 'stops', type: 'json', required: true },
    { name: 'timetables', type: 'json', required: true },
  ],
}
