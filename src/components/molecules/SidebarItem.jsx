import Icon from '../atoms/Icon.jsx';

export default function SidebarItem({ icon, active = false, children, ...props }) {
  return (
    <button
      type="button"
      className={`sidebar-item ${active ? 'sidebar-item--active' : ''}`}
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      <Icon name={icon} />
      {children}
    </button>
  );
}
