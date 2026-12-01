import type { Block } from 'payload'

import { link } from '@/fields/link'

import { toneOptions } from '../DisciplineTiles/config'

export const TwoUpCards: Block = {
  slug: 'twoUpCards',
  interfaceName: 'TwoUpCardsBlock',
  labels: {
    singular: 'Two-up cards (colourway)',
    plural: 'Two-up cards (colourway)',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'intro',
      type: 'text',
      admin: { description: 'One serif line under the heading.' },
    },
    {
      name: 'cards',
      type: 'array',
      minRows: 1,
      maxRows: 2,
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'tone',
          type: 'select',
          defaultValue: 'teal',
          options: toneOptions,
          required: true,
        },
        {
          type: 'row',
          fields: [
            { name: 'metaLeft', type: 'text', label: 'Top-left label', admin: { width: '50%' } },
            { name: 'metaRight', type: 'text', label: 'Top-right label', admin: { width: '50%' } },
          ],
        },
        {
          name: 'title',
          type: 'textarea',
          required: true,
          admin: { description: 'Huge uppercase. Use a line break, e.g. "The" / "Guides".' },
        },
        { name: 'body', type: 'textarea' },
        {
          name: 'buttonLabel',
          type: 'text',
          defaultValue: 'Discover',
        },
        link({ appearances: false, disableLabel: true }),
      ],
    },
  ],
}
