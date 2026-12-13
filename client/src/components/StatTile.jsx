import Card from './Card';

export default function StatTile({ label, value, hint }) {
  return (
    <Card flat>
      <div className="stat">
        <span className="caption muted">{label}</span>
        <span className="stat-value">{value}</span>
        {hint && <span className="caption muted">{hint}</span>}
      </div>
    </Card>
  );
}
