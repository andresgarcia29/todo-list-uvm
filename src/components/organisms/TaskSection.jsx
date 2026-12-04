import Badge from '../atoms/Badge.jsx';
import Icon from '../atoms/Icon.jsx';
import Text from '../atoms/Text.jsx';
import TaskItem from '../molecules/TaskItem.jsx';

export default function TaskSection({ icon, iconTone = 'accent', title, tasks, emptyText, ...itemProps }) {
  return (
    <section className="task-section">
      <header className="task-section__header">
        <Icon name={icon} tone={iconTone} />
        <Text as="h2" variant="title-large" className="task-section__title">{title}</Text>
        <Badge>{tasks.length}</Badge>
      </header>
      {tasks.length > 0 ? (
        <ul className="task-section__list">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskItem task={task} {...itemProps} />
            </li>
          ))}
        </ul>
      ) : (
        <Text className="task-section__empty">{emptyText}</Text>
      )}
    </section>
  );
}
