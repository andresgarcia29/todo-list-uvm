export default function Select({ options, ...props }) {
  return (
    <select className="select" {...props}>
      {options.map(({ value, label }) => (
        <option key={value} value={value}>{label}</option>
      ))}
    </select>
  );
}
