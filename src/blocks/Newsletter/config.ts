import type { Block } from 'payload'

export const Newsletter: Block = {
  slug: 'newsletter',
  interfaceName: 'NewsletterBlock',
  labels: {
    singular: 'Newsletter sign-up (colourway)',
    plural: 'Newsletter sign-ups (colourway)',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      defaultValue: 'Newsletter ( Monthly )',
    },
    {
      name: 'heading',
      type: 'textarea',
      required: true,
    },
    {
      name: 'body',
      type: 'textarea',
    },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      admin: {
        description:
          'The form that stores sign-ups (Forms in the sidebar). It needs an Email field named "email". With no form chosen, the email box is not shown.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'buttonLabel',
          type: 'text',
          defaultValue: 'Sign up',
          admin: { width: '50%' },
        },
        {
          name: 'successMessage',
          type: 'text',
          defaultValue: "You're on the list. One letter a month, nothing else.",
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'finePrint',
      type: 'text',
      admin: { description: 'Small mono line under the form.' },
    },
  ],
}
