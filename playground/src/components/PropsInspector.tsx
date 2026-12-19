import type { PropControl, PropValues } from "../catalog/types"
import { Button, ColorPicker, Select, Slider, Switch, TextField } from "@sandeep-jaiswar/ui"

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
          <Button variant="plain" size="sm" className="cat-reset-btn" onClick={onReset}>
            Reset
          </Button>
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
                <Select
                  id={`prop-${control.key}`}
                  aria-label={control.label}
                  value={String(val)}
                  onValueChange={(value) => onChange(control.key, value)}
                  options={(control.options ?? []).map((option) => ({ value: option, label: option }))}
                />
              </div>
            )
          }

          if (control.type === "text") {
            return (
              <div key={control.key} className="cat-prop-field">
                <TextField
                  id={`prop-${control.key}`}
                  label={control.label}
                  className="cat-inspector-field"
                  value={String(val)}
                  clearable={false}
                  onValueChange={(value) => onChange(control.key, value)}
                />
              </div>
            )
          }

          if (control.type === "number" || control.type === "range") {
            return (
              <div key={control.key} className="cat-prop-field">
                <div className="cat-prop-label">
                  {control.label} {control.type === "range" ? `(${val})` : ""}
                </div>
                {control.type === "range" ? (
                  <Slider
                    aria-label={control.label}
                    min={control.min}
                    max={control.max}
                    step={control.step}
                    value={Number(val)}
                    onValueChange={(value) => onChange(control.key, value)}
                  />
                ) : (
                  <TextField
                    id={`prop-${control.key}`}
                    label={control.label}
                    className="cat-inspector-field"
                    type="number"
                    clearable={false}
                    min={control.min}
                    max={control.max}
                    step={control.step}
                    value={String(val)}
                    onValueChange={(value) => onChange(control.key, Number(value))}
                  />
                )}
              </div>
            )
          }

          if (control.type === "color") {
            return (
              <div key={control.key} className="cat-prop-field">
                <ColorPicker
                  id={`prop-${control.key}`}
                  label={control.label}
                  className="cat-inspector-color"
                  value={String(val)}
                  onValueChange={(value) => onChange(control.key, value)}
                />
              </div>
            )
          }

          return (
            <div key={control.key} className="cat-prop-check">
              <span>{control.label}</span>
              <Switch
                aria-label={control.label}
                checked={Boolean(val)}
                onCheckedChange={(checked) => onChange(control.key, checked)}
              />
            </div>
          )
        })
      )}
    </aside>
  )
}
