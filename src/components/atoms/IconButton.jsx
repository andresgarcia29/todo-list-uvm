import Icon from './Icon.jsx';

export default function IconButton({ icon, label, danger = false, ...props }) {
  return (
    <button type="button" className={`icon-button ${danger ? 'icon-button--danger' : ''}`} aria-label={label} title={label} {...props}>
      <Icon name={icon} />
    </button>
  );
}
