import Checkbox from '../atoms/Checkbox.jsx';
import Icon from '../atoms/Icon.jsx';
import IconButton from '../atoms/IconButton.jsx';
import Tag from '../atoms/Tag.jsx';

const dateFormat = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });

export default function TaskItem({ task }) {
  return (
    <article className="task-item">
      <Checkbox checked={task.done} readOnly disabled aria-label={`Completar ${task.title}`} />
      <div className="task-item__body">
        <span className="task-item__title">{task.title}</span>
        <span className="task-item__date">
          <Icon name="calendar_today" />
          {dateFormat.format(new Date(task.createdAt))}
        </span>
      </div>
      {task.urgent && <Tag tone="urgent">Urgente</Tag>}
      {!task.urgent && task.tag && <Tag>{task.tag}</Tag>}
      <IconButton icon="edit" label="Editar" disabled />
      <IconButton icon="delete" label="Eliminar" disabled />
    </article>
  );
}
