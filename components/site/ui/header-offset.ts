/**
 * Hauteur du header principal en pixels, lue depuis la variable CSS
 * --header-h (définie dans app/globals.css). Les pages AI Studio avaient
 * calibré leurs éléments collants sur leur propre header de 68 px.
 */
export const AI_STUDIO_HEADER_PX = 68

export function headerHeightPx() {
  if (typeof window === 'undefined') return AI_STUDIO_HEADER_PX
  const root = document.documentElement
  const value = getComputedStyle(root).getPropertyValue('--header-h').trim()
  const rem = parseFloat(getComputedStyle(root).fontSize) || 16
  if (value.endsWith('rem')) return parseFloat(value) * rem
  if (value.endsWith('px')) return parseFloat(value)
  return AI_STUDIO_HEADER_PX
}
