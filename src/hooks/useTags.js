import posthog from 'posthog-js';
import useStoredList from './useStoredList.js';
import { isValidTagName } from '../domain/tasks.js';

export default function useTags() {
  const [tags, setTags] = useStoredList('todo.tags');

  function addTag(name) {
    if (!isValidTagName(tags, name)) return false;
    const id = crypto.randomUUID();
    setTags((current) => [...current, { id, name: name.trim() }]);
    posthog.capture('tag_created', { tag_id: id });
    return true;
  }

  function deleteTag(id) {
    setTags((current) => current.filter((tag) => tag.id !== id));
    posthog.capture('tag_deleted', { tag_id: id });
  }

  return { tags, addTag, deleteTag };
}
