import { useId } from 'react';

export default function Select({ label, options = [], id, ...rest }) {
  const auto = useId();
  const fieldId = id || auto;
  return (
    <div className="field">
      {label && <label htmlFor={fieldId}>{label}</label>}
      <select id={fieldId} className="input" {...rest}>
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o;
          return <option key={opt.value} value={opt.value}>{opt.label}</option>;
        })}
      </select>
    </div>
  );
}
