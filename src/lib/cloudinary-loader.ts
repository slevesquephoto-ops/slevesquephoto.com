import type { ImageLoaderProps } from "next/image"

const UPLOAD = "/image/upload/"

/**
 * Loader global de next/image : Cloudinary redimensionne et sert les images
 * directement, sans passer par l'optimiseur de Vercel (/_next/image).
 * Ne dépasse jamais la largeur demandée par buildCloudinaryUrl.
 */
export default function cloudinaryLoader({ src, width }: ImageLoaderProps): string {
  const start = src.indexOf(UPLOAD)
  if (!src.startsWith("https://res.cloudinary.com/") || start === -1) return src

  const base = src.slice(0, start + UPLOAD.length)
  const rest = src.slice(start + UPLOAD.length)
  const slash = rest.indexOf("/")
  if (slash === -1) return src

  const params = rest.slice(0, slash).split(",")
  const maxWidth = Number(params.find((p) => /^w_\d+$/.test(p))?.slice(2))
  if (!maxWidth) return src

  const target = Math.min(width, maxWidth)
  const resized = params.map((p) => {
    if (/^w_\d+$/.test(p)) return `w_${target}`
    // Garde le ratio des recadrages (ex. couvertures 900x675)
    if (/^h_\d+$/.test(p)) return `h_${Math.round((Number(p.slice(2)) * target) / maxWidth)}`
    return p
  })
  if (!params.some((p) => p.startsWith("c_"))) resized.push("c_limit")

  return `${base}${resized.join(",")}${rest.slice(slash)}`
}
