import type { Metadata } from 'next'
import { PinpointHome } from '@/components/Pinpoint/Home'

export const metadata: Metadata = {
  title: 'Pinpoint — Strategic Communication. Creative Transformation.',
  description:
    'A communication and creative powerhouse. We turn insights into strategies, ideas into experiences, and messages into real change.',
}

export default function HomePage() {
  return <PinpointHome />
}
