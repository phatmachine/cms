import type { User } from '@/payload-types'

/**
 * True only for users with the admin role. Existing users created before the
 * role field existed get migrated to 'admin' by hand (see AGENTS.md); access
 * checks never treat a missing role as admin.
 *
 * Intentionally takes only `req.user` (not full AccessArgs) so the same
 * function works as collection access, field access and in route handlers.
 */
export const isAdmin = ({ req: { user } }: { req: { user: User | null } }): boolean => {
  return user?.role === 'admin'
}
