import Button from '../atoms/Button.jsx';
import Text from '../atoms/Text.jsx';
import SidebarItem from '../molecules/SidebarItem.jsx';

const appVersion = import.meta.env.VITE_APP_VERSION;
const TASK_VIEWS = ['home', 'pending', 'history'];

export default function Sidebar({ view, onNavigate }) {
  return (
    <aside className="sidebar">
      <nav className="sidebar__nav">
        <SidebarItem icon="checklist" active={TASK_VIEWS.includes(view)} onClick={() => onNavigate('home')}>ToDo List</SidebarItem>
        <SidebarItem icon="label" active={view === 'tags'} onClick={() => onNavigate('tags')}>Tags</SidebarItem>
        <SidebarItem icon="bar_chart" active={view === 'analytics'} onClick={() => onNavigate('analytics')}>Analíticas</SidebarItem>
      </nav>
      <div className="sidebar__footer">
        <Text as="span" variant="body-small">Versión {appVersion}</Text>
        <Button variant="outlined" icon="logout" disabled>Cerrar sesión</Button>
      </div>
    </aside>
  );
}
