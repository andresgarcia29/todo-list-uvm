import posthog from 'posthog-js';
import Checkbox from '../atoms/Checkbox.jsx';
import Icon from '../atoms/Icon.jsx';
import IconButton from '../atoms/IconButton.jsx';
import Tag from '../atoms/Tag.jsx';
import { PRIORITY_LABELS } from '../atoms/priorityLabels.js';
import SubtaskList from './SubtaskList.jsx';
import { canComplete } from '../../domain/tasks.js';

const dateFormat = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });

export default function TaskItem({ task, tags, onUpdate, onStatusChange, onEdit, onDelete }) {
  const done = task.status === 'done';
  const blocked = !done && !canComplete(task);
  const completedCount = task.subtasks.filter((subtask) => subtask.done).length;

  return (
    <article className={`task-item ${done ? 'task-item--done' : ''}`}>
      <Checkbox
        checked={done}
        aria-disabled={blocked}
        onChange={() => {
          if (blocked) posthog.capture('task_completion_blocked', { task_id: task.id });
          else onStatusChange(task.id, done ? 'todo' : 'done');
        }}
        aria-label={`Completar ${task.title}`}
      />
      <div className="task-item__body">
        <span className="task-item__title">{task.title}</span>
        {task.description && <span className="task-item__description">{task.description}</span>}
        <span className="task-item__meta">
          <Icon name="calendar_today" />
          {dateFormat.format(new Date(task.createdAt))}
          {task.subtasks.length > 0 && ` · Subtareas ${completedCount}/${task.subtasks.length}`}
        </span>
        <div className="task-item__tags">
          <Tag tone={task.priority}>Prioridad {PRIORITY_LABELS[task.priority].toLowerCase()}</Tag>
          {tags.filter((tag) => task.tagIds.includes(tag.id)).map((tag) => (
            <Tag key={tag.id}>{tag.name}</Tag>
          ))}
        </div>
        {task.subtasks.length > 0 && (
          <SubtaskList subtasks={task.subtasks} onChange={(subtasks) => onUpdate(task.id, { subtasks })} />
        )}
        {blocked && <span className="task-item__meta">Completa todas las subtareas para terminarla.</span>}
      </div>
      <div className="task-item__actions">
        <IconButton icon="edit" label={`Editar ${task.title}`} onClick={() => onEdit(task.id)} />
        <IconButton icon="delete" label={`Eliminar ${task.title}`} danger onClick={() => onDelete(task)} />
      </div>
    </article>
  );
}
