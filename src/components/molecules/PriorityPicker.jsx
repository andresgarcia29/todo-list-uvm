import { PRIORITY_LABELS } from '../atoms/priorityLabels.js';
import { PRIORITIES } from '../../domain/tasks.js';

export default function PriorityPicker({ value, onChange }) {
  return (
    <fieldset className="priority-picker">
      <legend className="field-label">Prioridad</legend>
      {PRIORITIES.map((priority) => (
        <label key={priority} className="priority-picker__option">
          <input type="radio" name="priority" checked={value === priority} onChange={() => onChange(priority)} />
          {PRIORITY_LABELS[priority]}
        </label>
      ))}
    </fieldset>
  );
}
