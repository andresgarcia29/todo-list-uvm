import Icon from '../atoms/Icon.jsx';
import IconButton from '../atoms/IconButton.jsx';
import Tag from '../atoms/Tag.jsx';
import Text from '../atoms/Text.jsx';
import TagForm from '../molecules/TagForm.jsx';

export default function TagPanel({ tags, onCreate, onDelete }) {
  return (
    <section className="task-section">
      <header className="task-section__header">
        <Icon name="label" tone="accent" />
        <Text as="h1" variant="title-large" className="task-section__title">Tags</Text>
      </header>
      <TagForm onCreate={onCreate} />
      {tags.length > 0 ? (
        <ul className="task-section__list">
          {tags.map((tag) => (
            <li key={tag.id} className="tag-panel__item">
              <Tag>{tag.name}</Tag>
              <IconButton icon="delete" label={`Eliminar ${tag.name}`} danger onClick={() => onDelete(tag)} />
            </li>
          ))}
        </ul>
      ) : (
        <Text className="task-section__empty">Aún no tienes tags.</Text>
      )}
    </section>
  );
}
