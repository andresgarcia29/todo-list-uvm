import { useState } from 'react';
import Button from '../atoms/Button.jsx';
import TextField from '../atoms/TextField.jsx';

export default function TaskComposer({ onCreate }) {
  const [title, setTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onCreate(trimmed);
    setTitle('');
  }

  return (
    <form className="task-composer" onSubmit={handleSubmit}>
      <TextField
        icon="add_task"
        placeholder="Crea una nueva tarea…"
        aria-label="Nueva tarea"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Button type="submit" icon="add">Crear</Button>
      <span className="task-composer__hint">Escribe el título y pulsa Enter. Después podrás elegir prioridad, tags y subtareas.</span>
    </form>
  );
}
