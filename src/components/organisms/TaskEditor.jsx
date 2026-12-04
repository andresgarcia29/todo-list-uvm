import { useEffect, useRef, useState } from 'react';
import Button from '../atoms/Button.jsx';
import Text from '../atoms/Text.jsx';
import TextArea from '../atoms/TextArea.jsx';
import TextField from '../atoms/TextField.jsx';
import PriorityPicker from '../molecules/PriorityPicker.jsx';
import SubtaskList from '../molecules/SubtaskList.jsx';
import TagPicker from '../molecules/TagPicker.jsx';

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
    <dialog ref={dialogRef} className="task-editor" onClose={onClose} aria-label="Detalles de la tarea">
      <form className="task-editor__form" onSubmit={handleSubmit}>
        <Text as="h2" variant="title-large">Detalles de la tarea</Text>
        <label className="field-label" htmlFor="task-title">Título</label>
        <TextField id="task-title" required value={draft.title} onChange={(event) => change('title', event.target.value)} />
        <label className="field-label" htmlFor="task-description">Descripción (opcional)</label>
        <TextArea id="task-description" value={draft.description} onChange={(event) => change('description', event.target.value)} />
        <PriorityPicker value={draft.priority} onChange={(priority) => change('priority', priority)} />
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
