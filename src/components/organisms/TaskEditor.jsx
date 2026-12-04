import { useEffect, useRef, useState } from 'react';
import Button from '../atoms/Button.jsx';
import Select from '../atoms/Select.jsx';
import Text from '../atoms/Text.jsx';
import TextArea from '../atoms/TextArea.jsx';
import TextField from '../atoms/TextField.jsx';
import { PRIORITY_LABELS } from '../atoms/priorityLabels.js';
import SubtaskList from '../molecules/SubtaskList.jsx';
import TagPicker from '../molecules/TagPicker.jsx';
import { PRIORITIES } from '../../domain/tasks.js';

const priorityOptions = PRIORITIES.map((value) => ({ value, label: PRIORITY_LABELS[value] }));

export default function TaskEditor({ task, tags, onSave, onClose }) {
  const dialogRef = useRef(null);
  const [draft, setDraft] = useState(task);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  function change(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!draft.title.trim()) return;
    const { title, description, priority, tagIds, subtasks } = draft;
    onSave(task.id, { title, description, priority, tagIds, subtasks });
    onClose();
  }

  return (
    <dialog ref={dialogRef} className="task-editor" onClose={onClose} aria-label="Editar tarea">
      <form className="task-editor__form" onSubmit={handleSubmit}>
        <Text as="h2" variant="title-large">Editar tarea</Text>
        <TextField aria-label="Título" required value={draft.title} onChange={(event) => change('title', event.target.value)} />
        <TextArea
          aria-label="Descripción"
          placeholder="Descripción…"
          value={draft.description}
          onChange={(event) => change('description', event.target.value)}
        />
        <Text as="h3" variant="title-medium">Prioridad</Text>
        <Select
          aria-label="Prioridad"
          options={priorityOptions}
          value={draft.priority}
          onChange={(event) => change('priority', event.target.value)}
        />
        <Text as="h3" variant="title-medium">Tags</Text>
        <TagPicker tags={tags} selectedIds={draft.tagIds} onChange={(tagIds) => change('tagIds', tagIds)} />
        <Text as="h3" variant="title-medium">Subtareas</Text>
        <SubtaskList subtasks={draft.subtasks} onChange={(subtasks) => change('subtasks', subtasks)} editable />
        <div className="task-editor__actions">
          <Button variant="text" onClick={onClose}>Cancelar</Button>
          <Button type="submit">Guardar</Button>
        </div>
      </form>
    </dialog>
  );
}
