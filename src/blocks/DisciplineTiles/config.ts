import type { Block } from 'payload'

import { optionalLink } from '@/fields/optionalLink'

export const toneOptions = [
  { label: 'Blue', value: 'blue' },
  { label: 'Grey', value: 'grey' },
  { label: 'Teal', value: 'teal' },
  { label: 'Ink (black)', value: 'ink' },
  { label: 'Yellow', value: 'yellow' },
  { label: 'Guava (pink)', value: 'guava' },
  { label: 'Pumpkin (orange)', value: 'pumpkin' },
]

export const DisciplineTiles: Block = {
  slug: 'disciplineTiles',
  interfaceName: 'DisciplineTilesBlock',
  labels: {
    singular: 'Colour tiles (colourway)',
    plural: 'Colour tiles (colourway)',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'heading',
          type: 'textarea',
          admin: {
            width: '70%',
            description: 'Set in heavy uppercase. Use a line break to split it.',
          },
        },
        {
          name: 'countLabel',
          type: 'text',
          admin: { width: '30%', description: 'Mono, top-right, e.g. "( 04 )".' },
        },
      ],
    },
    {
      name: 'tiles',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'number',
              type: 'text',
              admin: { width: '30%', description: 'e.g. "001"' },
            },
            {
              name: 'tone',
              type: 'select',
              defaultValue: 'blue',
              options: toneOptions,
              required: true,
              admin: { width: '70%' },
            },
          ],
        },
        {
          name: 'title',
          type: 'textarea',
          required: true,
          admin: { description: 'Two short lines, e.g. "Exit" / "guides".' },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description:
              'Optional. Shown in greyscale, multiplied into the tile colour. Leave empty for a plain tile.',
          },
        },
        {
          name: 'quote',
          type: 'textarea',
          admin: {
            description:
              'Optional serif line in yellow, between the number and the title. Best on an Ink tile without an image.',
          },
        },
        ...optionalLink({ label: 'Make the tile a link' }),
      ],
    },
  ],
}
