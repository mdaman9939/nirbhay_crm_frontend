import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiFolder, FiCheckSquare, FiPlusCircle,
  FiLogOut, FiMenu, FiX, FiBarChart2
} from 'react-icons/fi';

const menuConfig = {
  state_head: [
    { label: 'Dashboard', path: '/state-head/dashboard', icon: FiHome },
    { label: 'All Projects', path: '/state-head/dashboard', icon: FiFolder, end: true },
    { label: 'Analytics', path: '/state-head/dashboard', icon: FiBarChart2, end: true },
  ],
  district_head: [
    { label: 'Dashboard', path: '/district-head/dashboard', icon: FiHome },
    { label: 'My Projects', path: '/district-head/dashboard', icon: FiFolder, end: true },
    { label: 'Tasks', path: '/district-head/tasks', icon: FiCheckSquare },
  ],
  sales: [
    { label: 'Dashboard', path: '/sales/dashboard', icon: FiHome },
    { label: 'Create Project', path: '/sales/create-project', icon: FiPlusCircle },
    { label: 'My Leads', path: '/sales/dashboard', icon: FiFolder, end: true },
  ],
  user: [
    { label: 'Dashboard', path: '/user/dashboard', icon: FiHome },
    { label: 'My Tasks', path: '/user/dashboard', icon: FiCheckSquare, end: true },
  ],
};

const roleLabels = {
  state_head: 'State Head',
  district_head: 'District Head',
  sales: 'Sales Executive',
  user: 'Field Worker',
};

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = menuConfig[user?.role] || [];

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <>
      {/* Mobile toggle */}
      <button onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white text-[#1E293B] p-2.5 rounded-xl shadow-md border border-[#E5E7EB]">
        <FiMenu size={18} />
      </button>

      {/* Overlay */}
      {open && <div className="md:hidden fixed inset-0 bg-black/30 z-40 animate-fade-in" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E5E7EB] flex flex-col transform transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        {/* Header */}
        <div className="px-5 py-5 border-b border-[#E5E7EB]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <div>
                <h1 className="text-sm font-bold text-[#1E293B]">CRM Suite</h1>
                <p className="text-[10px] text-gray-400">Management Portal</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="md:hidden text-gray-400 hover:text-[#1E293B]">
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* User */}
        <div className="px-4 py-4">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB]">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white text-xs font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[#1E293B] truncate">{user?.name}</p>
              <p className="text-[10px] text-gray-400">{roleLabels[user?.role] || user?.role}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-2">Menu</p>
          {items.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.path}
              end={item.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'text-gray-500 hover:text-[#1E293B] hover:bg-[#F8FAFC]'
                }`
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-[#E5E7EB]">
          <button onClick={handleLogout}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 w-full transition">
            <FiLogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
