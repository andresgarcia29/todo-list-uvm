import Text from '../atoms/Text.jsx';
import PageHeading from '../molecules/PageHeading.jsx';
import TaskSection from '../organisms/TaskSection.jsx';
import { groupByCompletionDay } from '../../domain/tasks.js';

const dayFormat = new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export default function HistoryPage({ tasks, itemProps }) {
  const groups = [...groupByCompletionDay(tasks)];

  return (
    <>
      <PageHeading title="Historial" subtitle="Tareas terminadas, por fecha de término" />
      {groups.length === 0 && <Text>Aún no has terminado ninguna tarea.</Text>}
      {groups.map(([day, dayTasks]) => (
        <TaskSection
          key={day ?? 'undated'}
          icon="history"
          title={day ? dayFormat.format(new Date(dayTasks[0].completedAt)) : 'Sin fecha de término'}
          tasks={dayTasks}
          {...itemProps}
        />
      ))}
    </>
  );
}
