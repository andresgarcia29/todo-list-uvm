import Avatar from '../atoms/Avatar.jsx';
import Icon from '../atoms/Icon.jsx';

export default function UserMenu({ name }) {
  return (
    <button type="button" className="user-menu" disabled>
      <Avatar name={name} />
      {name}
      <Icon name="expand_more" />
    </button>
  );
}
