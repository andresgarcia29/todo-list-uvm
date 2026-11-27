import Icon from './Icon.jsx';

export default function Button({ variant = 'filled', icon, type = 'button', children, ...props }) {
  return (
    <button type={type} className={`button button--${variant}`} {...props}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}
