import { PRIORITY_LABELS } from '../atoms/priorityLabels.js';
import PageHeading from '../molecules/PageHeading.jsx';
import TaskSection from '../organisms/TaskSection.jsx';
import { PRIORITIES } from '../../domain/tasks.js';

export default function PendingPage({ tasks, itemProps }) {
  const pendingTasks = tasks.filter((task) => task.status === 'todo');

  return (
    <>
      <PageHeading title="Tareas pendientes" subtitle="Ordenadas por prioridad" />
      {PRIORITIES.toReversed().map((priority) => (
        <TaskSection
          key={priority}
          icon={priority === 'high' ? 'priority_high' : 'checklist'}
          iconTone={priority === 'high' ? 'error' : 'accent'}
          title={`Prioridad ${PRIORITY_LABELS[priority].toLowerCase()}`}
          tasks={pendingTasks.filter((task) => task.priority === priority)}
          emptyText="Nada pendiente con esta prioridad."
          {...itemProps}
        />
      ))}
    </>
  );
}
