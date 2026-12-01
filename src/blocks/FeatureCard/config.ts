import type { Block } from 'payload'

import { optionalLink } from '@/fields/optionalLink'

export const FeatureCard: Block = {
  slug: 'featureCard',
  interfaceName: 'FeatureCardBlock',
  labels: {
    singular: 'Feature card (colourway)',
    plural: 'Feature cards (colourway)',
  },
  fields: [
    {
      name: 'backgroundType',
      type: 'select',
      defaultValue: 'image',
      options: [
        { label: 'Static image', value: 'image' },
        { label: 'Video (loops, muted)', value: 'video' },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (_, { backgroundType } = {}) => (backgroundType || 'image') === 'image',
      },
    },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (_, { backgroundType } = {}) => backgroundType === 'video',
      },
    },
    {
      name: 'title',
      type: 'textarea',
      required: true,
      admin: { description: 'Huge, centred, uppercase. One word per line works best.' },
    },
    {
      name: 'eyebrow',
      type: 'text',
      admin: { description: 'Mono label bottom-left, e.g. "Study ( Held attention )".' },
    },
    {
      name: 'body',
      type: 'textarea',
    },
    ...optionalLink({ label: 'Add a light pill button' }),
  ],
}
