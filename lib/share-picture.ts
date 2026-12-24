import path from 'node:path'
import sharp from 'sharp'
import { absoluteUrl } from '@/lib/site'
import type { ArticleMeta } from '@/lib/markdown'

/**
 * The picture that travels with an essay: link previews, Google Discover and
 * reading apps all show it. Google asks for one 1200 wide, 16:9, with no words
 * in it, so it is a crop of the essay's own painting or photograph.
 */
export const sharePictureSize = { width: 1200, height: 675 }
export const sharePictureType = 'image/jpeg'

/** What a page or feed needs to point at an essay's share picture. */
export function sharePicture(article: ArticleMeta) {
  return {
    url: absoluteUrl(`/article/${article.slug}/share.jpg`),
    ...sharePictureSize,
    alt: article.imageAlt,
  }
}

/**
 * Cuts the wide picture at the height the essay asks for with `imageFocus`.
 * Sharp can guess where to look, but it cut a face out of one photograph.
 */
export async function renderSharePicture({ image, imageFocus, ...size }: ArticleMeta) {
  const { width, height } = sharePictureSize
  const scale = Math.max(width / size.imageWidth, height / size.imageHeight)
  const scaled = {
    width: Math.max(width, Math.round(size.imageWidth * scale)),
    height: Math.max(height, Math.round(size.imageHeight * scale)),
  }

  return sharp(path.join(process.cwd(), 'public', image))
    .resize({ ...scaled, fit: 'fill' })
    .extract({
      left: Math.round((scaled.width - width) / 2),
      top: Math.round(((scaled.height - height) * imageFocus) / 100),
      width,
      height,
    })
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer()
}
