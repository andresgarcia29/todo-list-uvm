import Button from '../atoms/Button.jsx';
import Text from '../atoms/Text.jsx';
import SidebarItem from '../molecules/SidebarItem.jsx';

const appVersion = import.meta.env.VITE_APP_VERSION;

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar__nav">
        <SidebarItem icon="checklist" active>ToDo List</SidebarItem>
        <SidebarItem icon="bar_chart" disabled>Analytics</SidebarItem>
        <SidebarItem icon="done_all" disabled>Tareas realizadas</SidebarItem>
      </nav>
      <div className="sidebar__footer">
        <Text as="span" variant="body-small">Versión {appVersion}</Text>
        <Button variant="outlined" icon="logout" disabled>Cerrar sesión</Button>
      </div>
    </aside>
  );
}
