import type { GlobalConfig } from 'payload'

import { linkGroup } from '@/fields/linkGroup'
import { revalidateFooter } from './hooks/revalidateFooter'

/**
 * The colourway footer (design canvas FieldUnit.dc.html, "K.O. II"): a
 * full-height grey panel with a three-part mono top row, the
 * giant wordmark beside the disclosure, and a row of four spring "pads" that
 * play a short synth hit when pressed.
 */
export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  admin: {
    description:
      'The grey full-height footer on every page: mono top row, giant wordmark and disclosure, and four sound pads.',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'topLeft',
          type: 'text',
          label: 'Top row: left',
          defaultValue: '( RTM ) Rethink the Machine',
          admin: { width: '33%' },
        },
        {
          name: 'topCenter',
          type: 'text',
          label: 'Top row: centre',
          defaultValue: 'Anti-manipulation, not anti-internet.',
          admin: { width: '33%', description: 'Hidden on phones.' },
        },
        {
          name: 'topRight',
          type: 'text',
          label: 'Top row: right',
          defaultValue: 'Est. 2026',
          admin: { width: '33%' },
        },
      ],
    },
    {
      name: 'wordmark',
      type: 'text',
      label: 'Wordmark',
      defaultValue: 'Rethink the machine',
      admin: {
        description:
          'Set very large, one word per line, no full stop.',
      },
    },
    {
      name: 'disclosure',
      type: 'textarea',
      defaultValue:
        "Disclosure always, it's an independent critique, no guilt if you exit. You can leave whenever you want. That's the point.",
      label: 'Disclosure statement',
      admin: {
        description: 'The serif paragraph beside the wordmark.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'copyrightText',
          type: 'text',
          defaultValue: '© 2026 Rethink the Machine',
          label: 'Pad 1: copyright',
          admin: { width: '50%' },
        },
        {
          name: 'padSignature',
          type: 'text',
          defaultValue: 'Built on carbon',
          label: 'Pad 4: signature',
          admin: { width: '50%' },
        },
      ],
    },
    linkGroup({
      appearances: false,
      overrides: {
        name: 'legalLinks',
        label: 'Legal links',
        maxRows: 4,
        admin: {
          initCollapsed: true,
          description:
            'Small mono links under the top row, right-aligned, e.g. Privacy and Terms. Link to a page in Payload or type a URL. Links to a page that is not published yet are hidden until it is.',
        },
      },
    }),
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
