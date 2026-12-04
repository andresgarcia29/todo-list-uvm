import { useState } from 'react';
import AppHeader from './components/organisms/AppHeader.jsx';
import Sidebar from './components/organisms/Sidebar.jsx';
import TagPanel from './components/organisms/TagPanel.jsx';
import TaskEditor from './components/organisms/TaskEditor.jsx';
import AnalyticsPage from './components/pages/AnalyticsPage.jsx';
import HistoryPage from './components/pages/HistoryPage.jsx';
import HomePage from './components/pages/HomePage.jsx';
import PendingPage from './components/pages/PendingPage.jsx';
import DashboardLayout from './components/templates/DashboardLayout.jsx';
import useTags from './hooks/useTags.js';
import useTasks from './hooks/useTasks.js';

export default function App() {
  const { tasks, addTask, updateTask, setStatus, deleteTask, removeTag } = useTasks();
  const { tags, addTag, deleteTag } = useTags();
  const [view, setView] = useState('home');
  const [editingId, setEditingId] = useState(null);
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

  const pages = {
    home: <HomePage tasks={tasks} onCreate={(title) => setEditingId(addTask(title))} itemProps={itemProps} />,
    pending: <PendingPage tasks={tasks} itemProps={itemProps} />,
    history: <HistoryPage tasks={tasks} itemProps={itemProps} />,
    analytics: <AnalyticsPage tasks={tasks} tags={tags} />,
    tags: <TagPanel tags={tags} onCreate={addTag} onDelete={handleDeleteTag} />,
  };

  return (
    <DashboardLayout
      header={<AppHeader view={view} onNavigate={setView} />}
      sidebar={<Sidebar view={view} onNavigate={setView} />}
    >
      {pages[view]}
      {editingTask && (
        <TaskEditor key={editingTask.id} task={editingTask} tags={tags} onSave={updateTask} onClose={() => setEditingId(null)} />
      )}
    </DashboardLayout>
  );
}
