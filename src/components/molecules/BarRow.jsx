export default function BarRow({ label, value, max }) {
  return (
    <li className="bar-row" title={`${label}: ${value}`}>
      <span className="bar-row__label">{label}</span>
      <span className="bar-row__track" aria-hidden="true">
        <span className="bar-row__bar" style={{ width: `${(value / max) * 100}%` }} />
      </span>
      <span className="bar-row__value">{value}</span>
    </li>
  );
}
