import { useId } from "react";

/** Labeled text input + range slider with an accessible inline error. */
export default function Field({
  label,
  value,
  onChange,
  onBlur,
  error,
  prefix,
  suffix,
  slider, // { min, max, step, value }
  hint,
  children, // optional control rendered beside the label (e.g. unit toggle)
}) {
  const id = useId();
  const errId = `${id}-err`;

  return (
    <div className={`field ${error ? "field--error" : ""}`}>
      <div className="field__top">
        <label htmlFor={id}>{label}</label>
        {children}
      </div>

      <div className="field__box">
        {prefix && <span className="field__affix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errId : undefined}
        />
        {suffix && <span className="field__affix">{suffix}</span>}
      </div>

      {slider && (
        <input
          className="field__slider"
          type="range"
          min={slider.min}
          max={slider.max}
          step={slider.step}
          value={slider.value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} slider`}
          style={{
            "--fill": `${((slider.value - slider.min) / (slider.max - slider.min)) * 100}%`,
          }}
        />
      )}

      {error ? (
        <p id={errId} className="field__msg field__msg--error" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="field__msg">{hint}</p>
      )}
    </div>
  );
}
