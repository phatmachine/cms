import type { Access, CollectionConfig } from 'payload'

import { isAdmin } from '../../access/admin'

/**
 * Admins see and manage everyone. A non-admin user can read and edit only
 * their own record (the role field itself stays admin-only, so nobody can
 * promote themselves).
 */
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (user.role === 'admin') return true

  return {
    id: {
      equals: user.id,
    },
  }
}

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: isAdmin,
    create: isAdmin,
    delete: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
  },
  admin: {
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Editor',
          value: 'editor',
        },
      ],
      access: {
        // Only admins can assign or change roles, so a user can never
        // promote themselves (or anyone else) through a self-edit.
        create: isAdmin,
        update: isAdmin,
      },
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
