import type { Block } from 'payload'

import { FixedToolbarFeature, ItalicFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import { optionalLink } from '@/fields/optionalLink'

export const StatementBanner: Block = {
  slug: 'statementBanner',
  interfaceName: 'StatementBannerBlock',
  labels: {
    singular: 'Statement banner (colourway)',
    plural: 'Statement banners (colourway)',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'label',
          type: 'text',
          admin: { width: '50%', description: 'Mono, above a hairline, e.g. "Our thesis ( 01 )".' },
        },
        {
          name: 'sublabel',
          type: 'text',
          admin: {
            width: '50%',
            description: 'Optional second mono line in ink, e.g. a place and date.',
          },
        },
      ],
    },
    {
      name: 'statement',
      type: 'richText',
      required: true,
      admin: {
        description: 'One sentence. Italicise one phrase for emphasis, e.g. "glorious friction".',
      },
      editor: lexicalEditor({
        features: () => [ItalicFeature(), FixedToolbarFeature()],
      }),
    },
    ...optionalLink({ label: 'Add an outline button under the statement' }),
    {
      name: 'anchorId',
      type: 'text',
      label: 'Anchor id',
      admin: {
        description:
          'Optional. Lets the nav link to this section, e.g. "our-thesis" for /#our-thesis. Must be unique on the page.',
      },
    },
  ],
}
