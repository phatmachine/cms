import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Page, Post } from '@/payload-types'

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  onClick?: () => void
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  size?: ButtonProps['size'] | null
  style?: React.CSSProperties
  type?: 'custom' | 'reference' | null
  url?: string | null
}

/**
 * The href a CMS link resolves to, or undefined when it can't be built (e.g. a
 * reference to a doc that was deleted, unpublished or not populated). Lets
 * callers that use CMSLink as a card container fall back to a plain element.
 */
export const resolveHref = (
  link?: Pick<CMSLinkType, 'reference' | 'type' | 'url'> | null,
): string | undefined => {
  if (!link) return undefined
  const { type, reference, url } = link
  if (type === 'reference') {
    return typeof reference?.value === 'object' && reference.value.slug
      ? `${reference.relationTo !== 'pages' ? `/${reference.relationTo}` : ''}/${reference.value.slug}`
      : undefined
  }
  return url || undefined
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    onClick,
    reference,
    size: sizeFromProps,
    style,
    url,
  } = props

  const href =
    type === 'reference' && typeof reference?.value === 'object' && reference.value.slug
      ? resolveHref({ type, reference })
      : url

  if (!href) return null

  const size = appearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link
        className={cn(className)}
        href={href || url || ''}
        onClick={onClick}
        style={style}
        {...newTabProps}
      >
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link
        className={cn(className)}
        href={href || url || ''}
        onClick={onClick}
        style={style}
        {...newTabProps}
      >
        {label && label}
        {children && children}
      </Link>
    </Button>
  )
}
