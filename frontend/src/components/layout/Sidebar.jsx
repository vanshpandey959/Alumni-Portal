import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  FiHome, FiBriefcase, FiUsers, FiCalendar,
  FiMessageSquare, FiBarChart2, FiLogOut, FiX,
} from 'react-icons/fi';
import { logout } from '../../redux/slices/authSlice';
import Avatar from '../common/Avatar';
import { getRoleBadgeClass } from '../../utils/helpers';

const navItems = [
  { to: '/',        icon: FiHome,         label: 'Home Feed',   roles: ['student', 'alumni', 'admin'] },
  { to: '/jobs',    icon: FiBriefcase,    label: 'Jobs',        roles: ['student', 'alumni', 'admin'] },
  { to: '/alumni',  icon: FiUsers,        label: 'Alumni',      roles: ['student', 'alumni', 'admin'] },
  { to: '/events',  icon: FiCalendar,     label: 'Events',      roles: ['student', 'alumni', 'admin'] },
  { to: '/messages',icon: FiMessageSquare,label: 'Messages',    roles: ['student', 'alumni', 'admin'] },
  { to: '/admin',   icon: FiBarChart2,    label: 'Dashboard',   roles: ['admin'] },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const filteredNav = navItems.filter((item) => item.roles.includes(user?.role));

  return (
    <aside className={`
      fixed top-16 left-0 bottom-0 w-64 bg-white border-r border-gray-200 z-20
      flex flex-col transition-transform duration-300
      lg:translate-x-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      {/* Close on mobile */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 p-1 rounded-lg hover:bg-gray-100 lg:hidden"
      >
        <FiX size={18} />
      </button>

      {/* Profile summary */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <Avatar user={user} size="md" />
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 text-sm truncate">{user?.name}</p>
            {user?.role === 'alumni' && user?.company && (
              <p className="text-xs text-gray-500 truncate">{user.company}</p>
            )}
            {user?.role === 'student' && user?.course && (
              <p className="text-xs text-gray-500 truncate">{user.course}</p>
            )}
            <span className={`badge mt-1 ${getRoleBadgeClass(user?.role)}`}>{user?.role}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {filteredNav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      size={18}
                      className={isActive ? 'text-blue-600' : 'text-gray-400'}
                    />
                    {item.label}
                    {item.to === '/messages' && (
                      <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded-full">
                        Soon
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors w-full"
        >
          <FiLogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;