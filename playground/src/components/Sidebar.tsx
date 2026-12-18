import { CATALOG_CATEGORIES, CATALOG_ENTRIES } from "../catalog/registry"
import type { ComponentStatus } from "../catalog/types"

interface SidebarProps {
  activeId: string
  search: string
  onSearchChange: (q: string) => void
  onSelect: (id: string) => void
}

const STATUS_BADGE: Record<ComponentStatus, { text: string; className: string } | null> = {
  core: { text: "Core", className: "cat-pill cat-pill--core" },
  improved: { text: "Improved", className: "cat-pill cat-pill--imp" },
  new: { text: "New", className: "cat-pill cat-pill--new" },
  built: null,
}

export function Sidebar({ activeId, search, onSearchChange, onSelect }: SidebarProps) {
  const query = search.trim().toLowerCase()

  return (
    <aside className="cat-sidebar">
      <div className="cat-sidebar__head">
        <div className="cat-brand-row">
          <h1 className="cat-brand-name">@sandeep-jaiswar/ui</h1>
          <span className="cat-brand-badge">Catalogue</span>
        </div>
        <div className="cat-sidebar__search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            aria-label="Filter tokens or components"
            placeholder="Filter tokens or components..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <nav className="cat-sidebar__nav" aria-label="Component Catalogue">
        {CATALOG_CATEGORIES.map((category) => {
          const items = CATALOG_ENTRIES.filter(
            (entry) =>
              entry.category === category &&
              (!query ||
                entry.name.toLowerCase().includes(query) ||
                entry.description.toLowerCase().includes(query) ||
                entry.category.toLowerCase().includes(query)),
          )
          if (items.length === 0) return null

          return (
            <div key={category} className="cat-nav-group">
              <div className="cat-nav-group__label">{category}</div>
              {items.map((item) => {
                const badge = STATUS_BADGE[item.status]
                const isActive = item.id === activeId
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`cat-nav-item ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onSelect(item.id)}
                  >
                    <span>{item.name}</span>
                    {badge ? <span className={badge.className}>{badge.text}</span> : null}
                  </button>
                )
              })}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
