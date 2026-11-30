import type { CollectionConfig } from 'payload'
import { monitoringRead } from '../access/roles'

/** Server-side application events (real-time proxy, imports, auth). */
export const AppLogs: CollectionConfig = {
  slug: 'app-logs',
  labels: { singular: 'Log', plural: 'Log app' },
  admin: {
    group: 'App',
    useAsTitle: 'message',
    defaultColumns: ['createdAt', 'level', 'source', 'message'],
  },
  defaultSort: '-createdAt',
  access: {
    read: monitoringRead,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: 'level',
      label: 'Livello',
      type: 'select',
      index: true,
      options: [
        { label: 'Info', value: 'info' },
        { label: 'Avviso', value: 'warn' },
        { label: 'Errore', value: 'error' },
      ],
    },
    {
      name: 'source',
      label: 'Origine',
      type: 'select',
      index: true,
      options: [
        { label: 'Importazione', value: 'import' },
        { label: 'Tempo reale', value: 'realtime' },
        { label: 'Autenticazione', value: 'auth' },
        { label: 'Sistema', value: 'system' },
      ],
    },
    { name: 'message', label: 'Messaggio', type: 'text' },
    { name: 'details', label: 'Dettagli', type: 'json' },
  ],
}
