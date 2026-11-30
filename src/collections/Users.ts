import type { CollectionConfig } from 'payload'
import { cmsOnlyField, selfOrCms } from '../access/roles'

/** Accounts of the public app (separate from the `admins` CMS collection). */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utente app', plural: 'Utenti app' },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 30,
    maxLoginAttempts: 10,
    lockTime: 10 * 60 * 1000,
  },
  admin: {
    group: 'App',
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role', 'createdAt'],
    description: 'Account degli utenti dell’app. Assegna il ruolo Amministratore per dare accesso alla pagina /debug.',
  },
  access: {
    create: () => true,
    read: selfOrCms,
    update: selfOrCms,
    delete: selfOrCms,
  },
  fields: [
    { name: 'name', label: 'Nome', type: 'text', maxLength: 80 },
    {
      name: 'role',
      label: 'Ruolo',
      type: 'select',
      defaultValue: 'user',
      saveToJWT: true,
      options: [
        { label: 'Utente', value: 'user' },
        { label: 'Amministratore', value: 'admin' },
      ],
      // Only CMS editors can grant or change roles
      access: { create: cmsOnlyField, update: cmsOnlyField },
      admin: { position: 'sidebar' },
    },
    {
      name: 'favorites',
      label: 'Fermate preferite',
      type: 'array',
      maxRows: 50,
      admin: { initCollapsed: true },
      fields: [
        { name: 'stopId', label: 'Codice fermata', type: 'text', required: true },
        { name: 'name', label: 'Nome', type: 'text' },
        { name: 'dest', label: 'Direzione', type: 'text' },
        { name: 'routes', label: 'Linee mostrate (vuoto = tutte)', type: 'text', hasMany: true },
      ],
    },
  ],
}
