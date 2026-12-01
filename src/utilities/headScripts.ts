/**
 * Parses the Header global's "Head scripts" field (pasted vendor snippets,
 * e.g. analytics) into script descriptors the root layout renders inside
 * <head>. Only <script> tags are supported; HTML comments are ignored.
 */

export type HeadScript = {
  attrs: Record<string, string | boolean>
  content: string
}

const COMMENT = /<!--[\s\S]*?-->/g
const SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi
const ATTR = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g

// HTML attribute name -> React prop name, for the attributes a script tag
// legitimately carries. data-* attributes pass through unchanged.
const ALLOWED: Record<string, string> = {
  async: 'async',
  crossorigin: 'crossOrigin',
  defer: 'defer',
  id: 'id',
  integrity: 'integrity',
  nomodule: 'noModule',
  nonce: 'nonce',
  referrerpolicy: 'referrerPolicy',
  src: 'src',
  type: 'type',
}

const parseAttrs = (raw: string) => {
  const attrs: Record<string, string | boolean> = {}
  for (const m of raw.matchAll(ATTR)) {
    const name = m[1].toLowerCase()
    const value = m[2] ?? m[3] ?? m[4]
    const prop = name.startsWith('data-') ? name : ALLOWED[name]
    if (!prop) continue
    attrs[prop] = value === undefined ? true : value
  }
  return attrs
}

export const parseHeadScripts = (html?: string | null): HeadScript[] => {
  if (!html) return []
  const scripts: HeadScript[] = []
  for (const m of html.replace(COMMENT, '').matchAll(SCRIPT)) {
    const attrs = parseAttrs(m[1])
    const content = m[2].trim()
    if (!attrs.src && !content) continue
    scripts.push({ attrs, content })
  }
  return scripts
}

/** Field validation: everything outside <script> tags must be comments or whitespace. */
export const validateHeadScripts = (value?: string | null): true | string => {
  if (!value) return true
  const leftover = value.replace(COMMENT, '').replace(SCRIPT, '').trim()
  if (leftover) {
    return `Only <script> tags (and HTML comments) are supported here. Remove: "${leftover.slice(0, 60)}"`
  }
  return true
}
