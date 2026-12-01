import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { slugField } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField({
      position: undefined,
    }),
    {
      name: 'colour',
      type: 'select',
      label: 'Dot colour',
      options: [
        { label: 'Blue', value: 'blue' },
        { label: 'Grey', value: 'grey' },
        { label: 'Teal', value: 'teal' },
        { label: 'Yellow', value: 'yellow' },
        { label: 'Ink (black)', value: 'ink' },
      ],
      admin: {
        position: 'sidebar',
        description:
          'The coloured dot beside this category on the homepage post cards. Left empty, cards cycle blue, grey and teal.',
      },
    },
  ],
}
