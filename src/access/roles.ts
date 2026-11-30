import type { Access, FieldAccess, PayloadRequest } from 'payload'

/** Payload Admin (CMS) editor, signed in through Figma. */
export const isCmsUser = (req: PayloadRequest) => req.user?.collection === 'admins'
/** Signed-in user of the public app. */
export const isAppUser = (req: PayloadRequest) => req.user?.collection === 'users'
export const isAppAdmin = (req: PayloadRequest) =>
  isAppUser(req) && (req.user as { role?: string | null }).role === 'admin'

export const cmsOnlyField: FieldAccess = ({ req }) => isCmsUser(req)

/** CMS editors and app users with the admin role (monitoring data). */
export const monitoringRead: Access = ({ req }) => isCmsUser(req) || isAppAdmin(req)

/** CMS editors see every app user; an app user only sees their own record. */
export const selfOrCms: Access = ({ req }) => {
  if (isCmsUser(req)) return true
  if (isAppUser(req) && req.user) return { id: { equals: req.user.id } }
  return false
}

/** CMS editors with edit permission on the Make file (mirrors the platform viewer gate). */
export const cmsWriter: Access = ({ req }) => {
  if (!isCmsUser(req)) return false
  const perm = (req.user as { makePermission?: string | null }).makePermission
  return perm === undefined || perm === null || perm === 'edit'
}
export const cmsReader: Access = ({ req }) => isCmsUser(req)
