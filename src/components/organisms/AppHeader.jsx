import Icon from '../atoms/Icon.jsx';
import Text from '../atoms/Text.jsx';
import NavTab from '../molecules/NavTab.jsx';
import ThemeToggle from '../molecules/ThemeToggle.jsx';

const appTitle = import.meta.env.VITE_APP_TITLE;

const TABS = [
  { view: 'home', label: 'Inicio' },
  { view: 'pending', label: 'Tareas pendientes' },
  { view: 'history', label: 'Historial' },
];

export default function AppHeader({ view, onNavigate }) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__logo">
          <Icon name="task_alt" />
        </span>
        <Text as="span" variant="title-large">{appTitle}</Text>
      </div>
      <nav className="app-header__nav">
        {TABS.map((tab) => (
          <NavTab key={tab.view} active={view === tab.view} onClick={() => onNavigate(tab.view)}>{tab.label}</NavTab>
        ))}
      </nav>
      <div className="app-header__actions">
        <ThemeToggle />
      </div>
    </header>
  );
}
