import { useState } from 'react';
import Button from '../atoms/Button.jsx';
import Checkbox from '../atoms/Checkbox.jsx';
import IconButton from '../atoms/IconButton.jsx';
import TextField from '../atoms/TextField.jsx';
import { toggleSubtask } from '../../domain/tasks.js';

export default function SubtaskList({ subtasks, onChange, editable = false }) {
  const [title, setTitle] = useState('');

  function add() {
    if (!title.trim()) return;
    onChange([...subtasks, { id: crypto.randomUUID(), title: title.trim(), done: false }]);
    setTitle('');
  }

  function handleKeyDown(event) {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    add();
  }

  return (
    <div className="subtask-list">
      <ul className="subtask-list__items">
        {subtasks.map((subtask) => (
          <li key={subtask.id} className="subtask-list__item">
            <label className="subtask-list__label">
              <Checkbox checked={subtask.done} onChange={() => onChange(toggleSubtask(subtasks, subtask.id))} />
              <span className={subtask.done ? 'subtask-list__title--done' : ''}>{subtask.title}</span>
            </label>
            {editable && (
              <IconButton
                icon="close"
                label={`Eliminar ${subtask.title}`}
                onClick={() => onChange(subtasks.filter((item) => item.id !== subtask.id))}
              />
            )}
          </li>
        ))}
      </ul>
      {editable && (
        <div className="subtask-list__add">
          <TextField
            placeholder="Nueva subtarea…"
            aria-label="Nueva subtarea"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button variant="tonal" icon="add" onClick={add}>Añadir</Button>
        </div>
      )}
    </div>
  );
}
