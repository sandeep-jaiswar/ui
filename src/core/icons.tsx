import type { SVGProps } from "react"

/**
 * Inline glyphs. Kept in the library so consumers need no icon package.
 * All are decorative (`aria-hidden`); pair them with a text label.
 */
const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
}

export function BackChevron(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <polyline points="15 4 7 12 15 20" />
    </svg>
  )
}

export function DisclosureChevron(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <polyline points="9 4 17 12 9 20" />
    </svg>
  )
}

export function CheckMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <polyline points="4 12 10 18 20 6" />
    </svg>
  )
}

export function SearchGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} strokeWidth={2} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <line x1="15.5" y1="15.5" x2="21" y2="21" />
    </svg>
  )
}
