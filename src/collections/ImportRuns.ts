import type { CollectionConfig } from 'payload'
import { monitoringRead } from '../access/roles'

/** One record per execution of the timetable import job (append-only log). */
export const ImportRuns: CollectionConfig = {
  slug: 'import-runs',
  labels: { singular: 'Esecuzione importazione', plural: 'Esecuzioni importazione' },
  admin: {
    group: 'Orari ATM',
    useAsTitle: 'summary',
    defaultColumns: ['startedAt', 'trigger', 'status', 'durationMs', 'summary'],
  },
  defaultSort: '-startedAt',
  access: {
    read: monitoringRead,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    { name: 'summary', label: 'Riepilogo', type: 'text' },
    {
      name: 'status',
      label: 'Esito',
      type: 'select',
      index: true,
      options: [
        { label: 'In corso', value: 'running' },
        { label: 'Aggiornato', value: 'updated' },
        { label: 'Nessuna novità', value: 'unchanged' },
        { label: 'Saltato (fuori orario)', value: 'skipped' },
        { label: 'Errore', value: 'failed' },
      ],
    },
    {
      name: 'trigger',
      label: 'Origine',
      type: 'select',
      options: [
        { label: 'Pianificato', value: 'scheduled' },
        { label: 'Manuale', value: 'manual' },
      ],
    },
    { name: 'startedAt', label: 'Inizio', type: 'date', index: true, admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'finishedAt', label: 'Fine', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'durationMs', label: 'Durata (ms)', type: 'number' },
    { name: 'feedVersion', label: 'Versione feed', type: 'text' },
    { name: 'stats', label: 'Dettagli', type: 'json' },
  ],
}
