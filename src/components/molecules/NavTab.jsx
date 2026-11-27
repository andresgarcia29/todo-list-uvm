export default function NavTab({ active = false, children, ...props }) {
  return (
    <button
      type="button"
      className={`nav-tab ${active ? 'nav-tab--active' : ''}`}
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {children}
    </button>
  );
}
