import { NavLink, Outlet } from 'react-router-dom';
import { 
  Dumbbell, 
  Activity, 
  Utensils, 
  Users, 
  BarChart3, 
  UserCircle,
  HeartPulse
} from 'lucide-react';

const menuItems = [
  { to: '/', icon: UserCircle, label: 'Профиль' },
  { to: '/programs', icon: Dumbbell, label: 'Программы' },
  { to: '/tracking', icon: Activity, label: 'Трекинг' },
  { to: '/nutrition', icon: Utensils, label: 'Питание' },
  { to: '/social', icon: Users, label: 'Сообщество' },
  { to: '/analytics', icon: BarChart3, label: 'Аналитика' },
];

export const Layout = () => {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <h1>
          <HeartPulse size={32} />
          FitLife
        </h1>
        <nav>
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};