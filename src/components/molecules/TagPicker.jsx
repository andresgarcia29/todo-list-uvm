import Checkbox from '../atoms/Checkbox.jsx';
import Text from '../atoms/Text.jsx';

export default function TagPicker({ tags, selectedIds, onChange }) {
  if (tags.length === 0) return <Text variant="body-small">Crea tags desde el panel “Tags”.</Text>;

  function toggle(id) {
    onChange(selectedIds.includes(id) ? selectedIds.filter((item) => item !== id) : [...selectedIds, id]);
  }

  return (
    <div className="tag-picker">
      {tags.map((tag) => (
        <label key={tag.id} className="tag-picker__option">
          <Checkbox checked={selectedIds.includes(tag.id)} onChange={() => toggle(tag.id)} />
          {tag.name}
        </label>
      ))}
    </div>
  );
}
