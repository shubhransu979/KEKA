import { useId } from 'react';

export default function Input({ label, error, id, ...rest }) {
  const auto = useId();
  const fieldId = id || auto;
  return (
    <div className="field">
      {label && <label htmlFor={fieldId}>{label}</label>}
      <input id={fieldId} className="input" aria-invalid={!!error} {...rest} />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
