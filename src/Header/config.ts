import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { linkGroup } from '@/fields/linkGroup'
import { optionalLink } from '@/fields/optionalLink'
import { validateHeadScripts } from '@/utilities/headScripts'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  admin: {
    description:
      'The fixed three-column nav: wordmark left, index links centred, one link on the right. On phones the index links move into a menu that slides in from the right.',
  },
  fields: [
    {
      name: 'navItems',
      label: 'Index links (centre of the nav)',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
        {
          name: 'meta',
          type: 'text',
          label: 'Category label',
          admin: {
            description: 'Small label shown next to the link, e.g. "Essays" or "Receipts".',
          },
        },
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
    // Optional: a plain link() would make its label/URL required, blocking
    // every header save (and the seed) until someone invents a CTA.
    ...optionalLink({
      name: 'ctaLink',
      label: 'Add a right-hand link',
      description:
        'Top right of the nav, e.g. "Inquiry ( 0 )" to Contact. On phones it moves into the slide-in menu.',
    }),
    linkGroup({
      appearances: false,
      overrides: {
        name: 'footerLinks',
        label: 'Panel footer links',
        maxRows: 4,
        admin: {
          initCollapsed: true,
          description: 'Small secondary links shown at the bottom of the panel.',
        },
      },
    }),
    {
      name: 'footerNote',
      type: 'text',
      label: 'Panel footer note',
      defaultValue: 'No guilt at your exit. Close this whenever you want.',
    },
    {
      name: 'headScripts',
      type: 'code',
      label: 'Head scripts',
      admin: {
        language: 'html',
        description:
          'Paste third-party snippets (e.g. analytics) exactly as the vendor gives them. Added inside <head> on every public page, not the admin. Only <script> tags and HTML comments are allowed. Scripts run in every visitor\'s browser: only paste code from vendors you trust.',
      },
      validate: (value: string | null | undefined) => validateHeadScripts(value),
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
