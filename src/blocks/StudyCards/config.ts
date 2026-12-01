import type { Block } from 'payload'

import { optionalLink } from '@/fields/optionalLink'

export const StudyCards: Block = {
  slug: 'studyCards',
  interfaceName: 'StudyCardsBlock',
  labels: {
    singular: 'Post cards (colourway)',
    plural: 'Post cards (colourway)',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Current studies.',
    },
    ...optionalLink({ label: 'Add a link top-right (e.g. "View archive")' }),
    {
      name: 'populateBy',
      type: 'select',
      defaultValue: 'collection',
      options: [
        { label: 'Latest posts', value: 'collection' },
        { label: 'Individual selection', value: 'selection' },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        condition: (_, siblingData) => siblingData?.populateBy !== 'selection',
        description: 'Optional. Only show posts in these categories.',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 3,
      min: 1,
      max: 6,
      admin: {
        condition: (_, siblingData) => siblingData?.populateBy !== 'selection',
        step: 1,
      },
    },
    {
      name: 'selectedDocs',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      maxRows: 6,
      label: 'Selection',
      admin: {
        condition: (_, siblingData) => siblingData?.populateBy === 'selection',
      },
    },
  ],
}
