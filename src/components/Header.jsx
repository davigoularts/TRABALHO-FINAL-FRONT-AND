import { NavLink } from 'react-router-dom';
import Sidebar from './Sidebar';

function Header() {
  return (
    <nav className="menu">
      <div className="menu__body">
        <Sidebar />
        <div className="menu__links">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? 'menu__item menu__item--active' : 'menu__item'
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/disciplinas"
            className={({ isActive }) =>
              isActive ? 'menu__item menu__item--active' : 'menu__item'
            }
          >
            Disciplinas
          </NavLink>
          <NavLink
            to="/perfil"
            className={({ isActive }) =>
              isActive ? 'menu__item menu__item--active' : 'menu__item'
            }
          >
            Perfil
          </NavLink>
          <NavLink
            to="/tutoria"
            className={({ isActive }) =>
              isActive ? 'menu__item menu__item--active' : 'menu__item'
            }
          >
            TutorIA
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Header;
