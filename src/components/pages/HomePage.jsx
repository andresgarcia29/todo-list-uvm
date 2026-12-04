import { useState } from 'react';
import Text from '../atoms/Text.jsx';
import TaskComposer from '../molecules/TaskComposer.jsx';
import AppHeader from '../organisms/AppHeader.jsx';
import Sidebar from '../organisms/Sidebar.jsx';
import TagPanel from '../organisms/TagPanel.jsx';
import TaskEditor from '../organisms/TaskEditor.jsx';
import TaskSection from '../organisms/TaskSection.jsx';
import DashboardLayout from '../templates/DashboardLayout.jsx';
import useTags from '../../hooks/useTags.js';
import useTasks from '../../hooks/useTasks.js';

const userName = import.meta.env.VITE_USER_NAME;

export default function HomePage() {
  const { tasks, addTask, updateTask, setStatus, deleteTask, removeTag } = useTasks();
  const { tags, addTag, deleteTag } = useTags();
  const [view, setView] = useState('tasks');
  const [editingId, setEditingId] = useState(null);

  const pendingTasks = tasks.filter((task) => task.status === 'todo');
  const myTasks = pendingTasks.filter((task) => task.priority !== 'high');
  const urgentTasks = pendingTasks.filter((task) => task.priority === 'high');
  const doneTasks = tasks.filter((task) => task.status === 'done');
  const editingTask = tasks.find((task) => task.id === editingId);

  function handleDeleteTask(task) {
    if (window.confirm(`¿Eliminar la tarea “${task.title}”?`)) deleteTask(task.id);
  }

  function handleDeleteTag(tag) {
    if (!window.confirm(`¿Eliminar el tag “${tag.name}”? Se quitará de todas las tareas.`)) return;
    deleteTag(tag.id);
    removeTag(tag.id);
  }

  const itemProps = {
    tags,
    onUpdate: updateTask,
    onStatusChange: setStatus,
    onEdit: setEditingId,
    onDelete: handleDeleteTask,
  };

  return (
    <DashboardLayout header={<AppHeader />} sidebar={<Sidebar view={view} onNavigate={setView} />}>
      {view === 'tags' ? (
        <TagPanel tags={tags} onCreate={addTag} onDelete={handleDeleteTag} />
      ) : (
        <>
          <div className="home-page__greeting">
            <Text as="h1" variant="display-small">Hola, {userName} 👋</Text>
            <Text className="home-page__subtitle">
              Tienes {pendingTasks.length} {pendingTasks.length === 1 ? 'tarea pendiente' : 'tareas pendientes'}
            </Text>
          </div>
          <TaskComposer onCreate={addTask} />
          <TaskSection icon="checklist" title="Mis tareas" tasks={myTasks} emptyText="No tienes tareas por hacer aquí." {...itemProps} />
          <div className="home-page__columns">
            <TaskSection icon="priority_high" iconTone="error" title="Tareas urgentes" tasks={urgentTasks} emptyText="Sin tareas urgentes" {...itemProps} />
            <TaskSection icon="done_all" title="Terminadas" tasks={doneTasks} emptyText="Sin tareas terminadas" {...itemProps} />
          </div>
        </>
      )}
      {editingTask && (
        <TaskEditor key={editingTask.id} task={editingTask} tags={tags} onSave={updateTask} onClose={() => setEditingId(null)} />
      )}
    </DashboardLayout>
  );
}
