import { NavLink } from 'react-router-dom';
import {
  FiHome, FiSearch, FiCalendar, FiClock, FiUser, FiUsers,
  FiSettings, FiBarChart2,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';

const menus = {
  [ROLES.PATIENT]: [
    { to: '/patient/dashboard', label: 'Dashboard', icon: FiHome },
    { to: '/patient/doctors', label: 'Find Doctors', icon: FiSearch },
    { to: '/patient/appointments', label: 'My Appointments', icon: FiCalendar },
  ],
  [ROLES.DOCTOR]: [
    { to: '/doctor/dashboard', label: 'Dashboard', icon: FiHome },
    { to: '/doctor/appointments', label: 'Appointments', icon: FiClock },
    { to: '/doctor/availability', label: 'Availability', icon: FiSettings },
  ],
  [ROLES.ADMIN]: [
    { to: '/admin/dashboard', label: 'Dashboard', icon: FiBarChart2 },
    { to: '/admin/doctors', label: 'Manage Doctors', icon: FiUser },
    { to: '/admin/patients', label: 'Manage Patients', icon: FiUsers },
  ],
};

export default function Sidebar({ role }) {
  const { user, logout } = useAuth();
  const items = menus[role] || [];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-primary-50 text-primary-700'
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`;

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-100 p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Account</p>
        <p className="mt-1 truncate font-semibold text-slate-900">{user?.name}</p>
        <p className="truncate text-xs text-slate-500">{user?.email}</p>
        <span className="mt-2 inline-block rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
          {role}
        </span>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={linkClass}>
            <Icon className="h-5 w-5 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-100 p-4">
        <button type="button" onClick={logout} className="btn-secondary w-full text-sm">
          Sign out
        </button>
      </div>
    </aside>
  );
}
