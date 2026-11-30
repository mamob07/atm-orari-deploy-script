import type { GlobalConfig } from 'payload'

export const TimetableDataset: GlobalConfig = {
  slug: 'timetable-dataset',
  label: 'Orari ATM',
  admin: {
    group: 'Orari ATM',
    description:
      'Aggiornati automaticamente ogni notte alle 2:00 (ora di Milano) dal feed GTFS ufficiale ATM/AMAT del Comune di Milano.',
  },
  access: {
    read: () => true,
    update: () => false,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'lastStatus', label: 'Esito ultimo controllo', type: 'select', options: [
          { label: 'Aggiornato', value: 'updated' },
          { label: 'Nessuna novità', value: 'unchanged' },
          { label: 'Errore', value: 'failed' },
        ], admin: { readOnly: true } },
        { name: 'lastCheckAt', label: 'Ultimo controllo', type: 'date', admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
        { name: 'importedAt', label: 'Ultima importazione', type: 'date', admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
      ],
    },
    { name: 'lastMessage', label: 'Dettagli', type: 'textarea', admin: { readOnly: true } },
    {
      type: 'row',
      fields: [
        { name: 'feedVersion', label: 'Versione feed', type: 'text', admin: { readOnly: true } },
        { name: 'validFrom', label: 'Valido dal', type: 'text', admin: { readOnly: true } },
        { name: 'validTo', label: 'Valido fino al', type: 'text', admin: { readOnly: true } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'stopCount', label: 'Fermate', type: 'number', admin: { readOnly: true } },
        { name: 'routeCount', label: 'Linee', type: 'number', admin: { readOnly: true } },
        { name: 'scheduleVersion', label: 'Versione attiva', type: 'text', admin: { readOnly: true } },
      ],
    },
    // Legacy dataset pointer (day-type format) kept for previously published code
    { name: 'activeVersion', type: 'text', admin: { hidden: true } },
    { name: 'dates', type: 'json', admin: { hidden: true } },
    /** Feed dates and the service group of each date (date-exact timetables). */
    { name: 'days', type: 'json', admin: { hidden: true } },
    { name: 'routes', type: 'json', admin: { hidden: true } },
  ],
}
