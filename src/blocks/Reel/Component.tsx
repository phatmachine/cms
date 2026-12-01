import React from 'react'

import type { ReelBlock as Props } from '@/payload-types'

import { getMediaUrl } from '@/utilities/getMediaUrl'

import { ReelClient } from './Component.client'

export const ReelBlock: React.FC<Props> = ({ description, label, poster, video }) => {
  if (!video || typeof video !== 'object' || !video.url) return null
  const posterUrl = poster && typeof poster === 'object' && poster.url ? getMediaUrl(poster.url) : null

  return (
    <ReelClient
      description={description}
      label={label}
      poster={posterUrl}
      src={getMediaUrl(video.url)}
      type={video.mimeType}
    />
  )
}
