import type { Block } from 'payload'

export const Reel: Block = {
  slug: 'reel',
  interfaceName: 'ReelBlock',
  labels: {
    singular: 'Reel (pinned video)',
    plural: 'Reels (pinned video)',
  },
  fields: [
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description:
          'MP4 or WebM. Plays muted and looped. It grows from an inset card to full screen as it scrolls in, then pins for one screen.',
      },
    },
    {
      name: 'poster',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional still shown before the video loads.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'label',
          type: 'text',
          defaultValue: 'Reel ( 001 )',
          admin: { width: '50%' },
        },
        {
          name: 'description',
          type: 'text',
          label: 'Description for screen readers',
          admin: { width: '50%' },
        },
      ],
    },
  ],
}
