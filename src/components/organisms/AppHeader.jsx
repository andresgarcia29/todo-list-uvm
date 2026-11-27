import Icon from '../atoms/Icon.jsx';
import Text from '../atoms/Text.jsx';
import NavTab from '../molecules/NavTab.jsx';
import UserMenu from '../molecules/UserMenu.jsx';

const appTitle = import.meta.env.VITE_APP_TITLE;
const userName = import.meta.env.VITE_USER_NAME;

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__logo">
          <Icon name="task_alt" />
        </span>
        <Text as="span" variant="title-large">{appTitle}</Text>
      </div>
      <nav className="app-header__nav">
        <NavTab active>Inicio</NavTab>
        <NavTab disabled>Tareas pendientes</NavTab>
        <NavTab disabled>Historial</NavTab>
      </nav>
      <UserMenu name={userName} />
    </header>
  );
}
