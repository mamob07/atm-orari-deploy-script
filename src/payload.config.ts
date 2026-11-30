import path from 'path'
import { buildFigmaConfig } from '@payloadcms/figma'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { TimetableChunks } from './collections/TimetableChunks'
import { Users } from './collections/Users'
import { ImportRuns } from './collections/ImportRuns'
import { AppLogs } from './collections/AppLogs'
import { TimetableDataset } from './globals/TimetableDataset'
import { importGtfsTask } from './jobs/importGtfs'
import { cmsWriter, monitoringRead } from './access/roles'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildFigmaConfig({
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { 'en': adminLanguage },
  },
  collections: [Admins, Media, Folders, Tags, Users, TimetableChunks, ImportRuns, AppLogs],
  globals: [TimetableDataset],
  jobs: {
    tasks: [importGtfsTask],
    // Job records: visible to CMS editors and app admins, never writable by app users
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      access: { read: monitoringRead, create: cmsWriter, update: cmsWriter, delete: cmsWriter },
    }),
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [mcpPlugin({})],
  figma: {},
})
