import type { Field } from 'payload'

import { link } from './link'

/**
 * A link group that can be left out. `link()` marks its label and URL/document
 * as required, which Payload enforces even when the editor never meant to add
 * a link; hiding the group behind a checkbox skips that validation until the
 * box is ticked. Renders as `enable<Name>` + `<name>`.
 */
export const optionalLink = ({
  description,
  label,
  name = 'link',
}: {
  description?: string
  label: string
  name?: string
}): Field[] => {
  const toggle = `enable${name.charAt(0).toUpperCase()}${name.slice(1)}`
  return [
    {
      name: toggle,
      type: 'checkbox',
      label,
      admin: description ? { description } : undefined,
    },
    link({
      appearances: false,
      overrides: {
        name,
        label: false,
        admin: {
          condition: (_, siblingData) => Boolean(siblingData?.[toggle]),
        },
      },
    }),
  ]
}
