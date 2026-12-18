import type { PropControl, PropValues } from "../catalog/types"

interface PropsInspectorProps {
  controls: ReadonlyArray<PropControl>
  values: PropValues
  onChange: (key: string, value: string | number | boolean) => void
  onReset: () => void
}

export function PropsInspector({ controls, values, onChange, onReset }: PropsInspectorProps) {
  return (
    <aside className="cat-stage-props">
      <div className="cat-props-head">
        <p className="cat-props-title">Interactive Props</p>
        {controls.length > 0 ? (
          <button type="button" className="cat-reset-btn" onClick={onReset}>
            Reset
          </button>
        ) : null}
      </div>

      {controls.length === 0 ? (
        <p style={{ fontSize: 13, color: "var(--cat-text-muted)", margin: 0 }}>
          Accepts standard native props, <code>className</code>, and <code>style</code>.
        </p>
      ) : (
        controls.map((control) => {
          const val = values[control.key]
          if (control.type === "select") {
            return (
              <div key={control.key} className="cat-prop-field">
                <label htmlFor={`prop-${control.key}`}>{control.label}</label>
                <select
                  id={`prop-${control.key}`}
                  value={String(val)}
                  onChange={(e) => onChange(control.key, e.target.value)}
                >
                  {(control.options ?? []).map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )
          }

          if (control.type === "text") {
            return (
              <div key={control.key} className="cat-prop-field">
                <label htmlFor={`prop-${control.key}`}>{control.label}</label>
                <input
                  id={`prop-${control.key}`}
                  type="text"
                  value={String(val)}
                  onChange={(e) => onChange(control.key, e.target.value)}
                />
              </div>
            )
          }

          if (control.type === "number" || control.type === "range") {
            return (
              <div key={control.key} className="cat-prop-field">
                <label htmlFor={`prop-${control.key}`}>
                  {control.label} {control.type === "range" ? `(${val})` : ""}
                </label>
                <input
                  id={`prop-${control.key}`}
                  type={control.type}
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={Number(val)}
                  onChange={(e) => onChange(control.key, Number(e.target.value))}
                />
              </div>
            )
          }

          if (control.type === "color") {
            return (
              <div key={control.key} className="cat-prop-field">
                <label htmlFor={`prop-${control.key}`}>{control.label}</label>
                <input
                  id={`prop-${control.key}`}
                  type="color"
                  value={String(val)}
                  onChange={(e) => onChange(control.key, e.target.value)}
                />
              </div>
            )
          }

          return (
            <label key={control.key} className="cat-prop-check">
              <span>{control.label}</span>
              <input type="checkbox" checked={Boolean(val)} onChange={(e) => onChange(control.key, e.target.checked)} />
            </label>
          )
        })
      )}
    </aside>
  )
}
