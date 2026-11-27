import Text from '../atoms/Text.jsx';
import TaskComposer from '../molecules/TaskComposer.jsx';
import AppHeader from '../organisms/AppHeader.jsx';
import Sidebar from '../organisms/Sidebar.jsx';
import TaskSection from '../organisms/TaskSection.jsx';
import DashboardLayout from '../templates/DashboardLayout.jsx';
import useTasks from '../../hooks/useTasks.js';

const userName = import.meta.env.VITE_USER_NAME;

export default function HomePage() {
  const { tasks, addTask } = useTasks();
  const pendingTasks = tasks.filter((task) => !task.done);
  const myTasks = pendingTasks.filter((task) => !task.urgent);
  const urgentTasks = pendingTasks.filter((task) => task.urgent);
  const pastTasks = tasks.filter((task) => task.done);

  return (
    <DashboardLayout header={<AppHeader />} sidebar={<Sidebar />}>
      <div className="home-page__greeting">
        <Text as="h1" variant="display-small">Hola, {userName} 👋</Text>
        <Text className="home-page__subtitle">
          Tienes {pendingTasks.length} {pendingTasks.length === 1 ? 'tarea pendiente' : 'tareas pendientes'}
        </Text>
      </div>
      <TaskComposer onCreate={addTask} />
      <TaskSection icon="checklist" title="Mis tareas" tasks={myTasks} emptyText="Aún no tienes tareas. ¡Crea la primera!" />
      <div className="home-page__columns">
        <TaskSection icon="priority_high" iconTone="error" title="Tareas urgentes" tasks={urgentTasks} emptyText="Sin tareas urgentes" />
        <TaskSection icon="history" title="Tareas pasadas" tasks={pastTasks} emptyText="Sin tareas pasadas" />
      </div>
    </DashboardLayout>
  );
}
