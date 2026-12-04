import { useState } from 'react';
import posthog from 'posthog-js';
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
  const [editing, setEditing] = useState(null);
  const editingTask = tasks.find((task) => task.id === editing?.id);

  function navigate(next) {
    if (next !== view) posthog.capture('view_changed', { view: next, previous_view: view });
    setView(next);
  }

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
    onEdit: (id) => setEditing({ id, fromCreation: false }),
    onDelete: handleDeleteTask,
  };

  const pages = {
    home: <HomePage tasks={tasks} onCreate={(title) => setEditing({ id: addTask(title), fromCreation: true })} itemProps={itemProps} />,
    pending: <PendingPage tasks={tasks} itemProps={itemProps} />,
    history: <HistoryPage tasks={tasks} itemProps={itemProps} />,
    analytics: <AnalyticsPage tasks={tasks} tags={tags} />,
    tags: <TagPanel tags={tags} onCreate={addTag} onDelete={handleDeleteTag} />,
  };

  return (
    <DashboardLayout
      header={<AppHeader view={view} onNavigate={navigate} />}
      sidebar={<Sidebar view={view} onNavigate={navigate} />}
    >
      {pages[view]}
      {editingTask && (
        <TaskEditor
          key={editingTask.id}
          task={editingTask}
          tags={tags}
          onSave={(id, changes) => updateTask(id, changes, { from_creation: editing.fromCreation })}
          onClose={() => setEditing(null)}
          onDismiss={(hadChanges) =>
            posthog.capture('task_editor_dismissed', {
              task_id: editingTask.id,
              from_creation: editing.fromCreation,
              had_changes: hadChanges,
            })
          }
        />
      )}
    </DashboardLayout>
  );
}
