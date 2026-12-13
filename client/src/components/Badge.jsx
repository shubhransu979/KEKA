// Filled badge = positive state, outlined = everything else. Always icon + text, never red/green.
const ICONS = { positive: '✓', neutral: '○' };

export default function Badge({ positive = false, children }) {
  return (
    <span className={`badge ${positive ? 'badge-filled' : 'badge-outline'}`}>
      <span aria-hidden="true">{positive ? ICONS.positive : ICONS.neutral}</span>
      {children}
    </span>
  );
}
