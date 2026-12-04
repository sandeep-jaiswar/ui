import { Story, Variant } from "@histoire/plugin-react"

export default function IntroductionStory() {
  return (
    <Story title="Introduction" group="Getting Started">
      <Variant title="Overview">
        <div style={{ maxWidth: 760, display: "grid", gap: 18, lineHeight: 1.6 }}>
          <h1>Sandeep UI</h1>
          <p>Accessible, zero-dependency React components you can copy, compose, and ship.</p>
          <p>
            Sandeep UI is designed for teams that want a small, understandable component layer instead of a large
            runtime framework. Every component is documented with working examples, keyboard behavior, states, and
            implementation notes.
          </p>
          <h2>Getting started</h2>
          <pre style={{ padding: 16, overflowX: "auto" }}>npm install @sandeep-jaiswar/ui</pre>
          <h2>Design principles</h2>
          <p>
            Components use semantic HTML, visible focus states, keyboard navigation, and ARIA patterns where native
            elements are not enough.
          </p>
        </div>
      </Variant>
    </Story>
  )
}

