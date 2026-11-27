import Icon from './Icon.jsx';

export default function TextField({ icon, ...props }) {
  return (
    <label className="text-field">
      {icon && <Icon name={icon} />}
      <input className="text-field__input" {...props} />
    </label>
  );
}
