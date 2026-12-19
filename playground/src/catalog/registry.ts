import { actionEntries } from "./actions"
import { feedbackEntries } from "./feedback"
import { foundationEntries } from "./foundations"
import { inputEntries } from "./inputs"
import { navigationEntries } from "./navigation"
import type { CatalogCategory, CatalogEntry } from "./types"

export const CATALOG_CATEGORIES: ReadonlyArray<CatalogCategory> = [
  "Foundations",
  "Actions",
  "Inputs & Forms",
  "Navigation & Data",
  "Feedback & Overlays",
]

export const CATALOG_ENTRIES: ReadonlyArray<CatalogEntry> = [
  ...foundationEntries,
  ...actionEntries,
  ...inputEntries,
  ...navigationEntries,
  ...feedbackEntries,
]

export const CATALOG_BY_ID: Readonly<Record<string, CatalogEntry>> = Object.fromEntries(
  CATALOG_ENTRIES.map((entry) => [entry.id, entry]),
)

export const ACCENT_SWATCHES: ReadonlyArray<{ label: string; color: string }> = [
  { label: "Cobalt", color: "#0058BC" },
  { label: "Cobalt Blue", color: "#007AFF" },
  { label: "Crimson", color: "#FF2D55" },
  { label: "Emerald", color: "#15803D" },
  { label: "Indigo", color: "#5856D6" },
]

export const RADIUS_OPTIONS: ReadonlyArray<{ label: string; value: string }> = [
  { label: "Sharp (4px)", value: "4px" },
  { label: "Default (6px)", value: "6px" },
  { label: "Rounded (10px)", value: "10px" },
  { label: "Pill (999px)", value: "999px" },
]
