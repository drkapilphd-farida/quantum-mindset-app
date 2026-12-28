import { buildOgImageResponse, OG_IMAGE_SIZE } from '@/lib/seo/ogImage'

export const alt = 'Mind Kundali by Mind Ur Mind'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default async function Image(): Promise<ReturnType<typeof buildOgImageResponse>> {
  return buildOgImageResponse({ eyebrow: 'Mind Ur Mind', heading: 'Mind Kundali: your birth sky, your mind, your next 5 years' })
}
