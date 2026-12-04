import Text from '../atoms/Text.jsx';
import BarRow from '../molecules/BarRow.jsx';

export default function BarChart({ title, items, emptyText, note }) {
  const max = Math.max(1, ...items.map((item) => item.value));

  return (
    <section className="bar-chart">
      <Text as="h2" variant="title-large">{title}</Text>
      {items.length > 0 ? (
        <ul className="bar-chart__rows">
          {items.map((item) => (
            <BarRow key={item.key} label={item.label} value={item.value} max={max} />
          ))}
        </ul>
      ) : (
        <Text className="task-section__empty">{emptyText}</Text>
      )}
      {note && <Text variant="body-small" className="bar-chart__note">{note}</Text>}
    </section>
  );
}
