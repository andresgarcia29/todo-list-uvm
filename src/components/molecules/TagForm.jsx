import { useState } from 'react';
import Button from '../atoms/Button.jsx';
import Text from '../atoms/Text.jsx';
import TextField from '../atoms/TextField.jsx';

export default function TagForm({ onCreate }) {
  const [name, setName] = useState('');
  const [rejected, setRejected] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return;
    const created = onCreate(name);
    setRejected(!created);
    if (created) setName('');
  }

  return (
    <form className="tag-form" onSubmit={handleSubmit}>
      <div className="tag-form__row">
        <TextField
          icon="label"
          placeholder="Nombre del tag…"
          aria-label="Nuevo tag"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setRejected(false);
          }}
        />
        <Button type="submit" icon="add">Crear tag</Button>
      </div>
      {rejected && <Text variant="body-small">Ya existe un tag con ese nombre.</Text>}
    </form>
  );
}
