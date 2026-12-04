import PageHeading from '../molecules/PageHeading.jsx';
import TaskComposer from '../molecules/TaskComposer.jsx';
import TaskSection from '../organisms/TaskSection.jsx';

export default function HomePage({ tasks, onCreate, itemProps }) {
  const pendingTasks = tasks.filter((task) => task.status === 'todo');
  const myTasks = pendingTasks.filter((task) => task.priority !== 'high');
  const urgentTasks = pendingTasks.filter((task) => task.priority === 'high');
  const doneTasks = tasks.filter((task) => task.status === 'done');

  return (
    <>
      <PageHeading
        title="Hola 👋"
        subtitle={`Tienes ${pendingTasks.length} ${pendingTasks.length === 1 ? 'tarea pendiente' : 'tareas pendientes'}`}
      />
      <TaskComposer onCreate={onCreate} />
      <TaskSection icon="checklist" title="Mis tareas" tasks={myTasks} emptyText="No tienes tareas por hacer aquí." {...itemProps} />
      <div className="page-columns">
        <TaskSection icon="priority_high" iconTone="error" title="Tareas urgentes" tasks={urgentTasks} emptyText="Sin tareas urgentes" {...itemProps} />
        <TaskSection icon="done_all" title="Terminadas" tasks={doneTasks} emptyText="Sin tareas terminadas" {...itemProps} />
      </div>
    </>
  );
}
