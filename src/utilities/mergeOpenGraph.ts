import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: 'Strategic communication. Creative transformation. We make communication matter.',
  images: [
    {
      url: `${getServerSideURL()}/brand/social-share.png`,
      width: 1200,
      height: 630,
      type: 'image/png',
      alt: 'Pinpoint. We make communication matter.',
    },
  ],
  siteName: 'Pinpoint',
  title: 'Pinpoint — Strategic Communication. Creative Transformation.',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
