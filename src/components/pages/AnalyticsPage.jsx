import { PRIORITY_LABELS } from '../atoms/priorityLabels.js';
import PageHeading from '../molecules/PageHeading.jsx';
import StatTile from '../molecules/StatTile.jsx';
import BarChart from '../organisms/BarChart.jsx';
import { PRIORITIES, completionsPerDay } from '../../domain/tasks.js';

const dayFormat = new Intl.DateTimeFormat('es-MX', { weekday: 'short', day: 'numeric' });

export default function AnalyticsPage({ tasks, tags }) {
  const pendingTasks = tasks.filter((task) => task.status === 'todo');
  const doneTasks = tasks.filter((task) => task.status === 'done');
  const undatedCount = doneTasks.filter((task) => !task.completedAt).length;
  const completionRate = tasks.length ? Math.round((doneTasks.length / tasks.length) * 100) : 0;

  const lastWeek = completionsPerDay(tasks).map(({ date, count }) => ({
    key: date.toDateString(),
    label: dayFormat.format(date),
    value: count,
  }));
  const byPriority = PRIORITIES.toReversed().map((priority) => ({
    key: priority,
    label: PRIORITY_LABELS[priority],
    value: pendingTasks.filter((task) => task.priority === priority).length,
  }));
  const byTag = tags
    .map((tag) => ({
      key: tag.id,
      label: tag.name,
      value: tasks.filter((task) => task.tagIds.includes(tag.id)).length,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <>
      <PageHeading title="Analíticas" subtitle="Calculadas con las tareas que existen hoy" />
      <div className="analytics-page__stats">
        <StatTile label="Total de tareas" value={tasks.length} />
        <StatTile label="Pendientes" value={pendingTasks.length} />
        <StatTile label="Terminadas" value={doneTasks.length} />
        <StatTile label="Avance" value={`${completionRate}%`} />
      </div>
      <BarChart
        title="Terminadas en los últimos 7 días"
        items={lastWeek}
        note={undatedCount > 0 ? `Terminadas sin fecha registrada, no incluidas: ${undatedCount}` : undefined}
      />
      <div className="page-columns">
        <BarChart title="Pendientes por prioridad" items={byPriority} />
        <BarChart title="Tareas por tag" items={byTag} emptyText="Aún no tienes tags." />
      </div>
    </>
  );
}
