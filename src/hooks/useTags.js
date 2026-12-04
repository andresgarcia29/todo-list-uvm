import useStoredList from './useStoredList.js';
import { isValidTagName } from '../domain/tasks.js';

export default function useTags() {
  const [tags, setTags] = useStoredList('todo.tags');

  function addTag(name) {
    if (!isValidTagName(tags, name)) return false;
    setTags((current) => [...current, { id: crypto.randomUUID(), name: name.trim() }]);
    return true;
  }

  return { tags, addTag, deleteTag: (id) => setTags((current) => current.filter((tag) => tag.id !== id)) };
}
