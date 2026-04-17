import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiCheckSquare, FiArrowRight } from 'react-icons/fi';

const taskConfig = {
  PENDING: { badge: 'bg-amber-50 text-amber-700', accent: 'border-l-amber-400' },
  IN_PROGRESS: { badge: 'bg-blue-50 text-[#2563EB]', accent: 'border-l-[#2563EB]' },
  COMPLETED: { badge: 'bg-green-50 text-[#10B981]', accent: 'border-l-[#10B981]' },
};

export default function UserDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const r = await API.get('/tasks'); setTasks(r.data); } catch {} finally { setLoading(false); } })(); }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-[3px] border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-[#1E293B]">My Tasks</h1><p className="text-sm text-gray-400 mt-0.5">View and update your assigned tasks</p></div>
      {tasks.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E5E7EB] py-16 text-center"><FiCheckSquare className="mx-auto text-gray-200 mb-2" size={40} /><p className="text-gray-400 text-sm">No tasks assigned yet</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
          {tasks.map((t) => { const tc = taskConfig[t.status] || taskConfig.PENDING; return (
            <Link key={t._id} to={`/user/tasks/${t._id}`} className={`block bg-white rounded-xl border border-[#E5E7EB] border-l-4 ${tc.accent} p-5 card-hover group`}>
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-semibold text-[#1E293B] flex-1 mr-2 group-hover:text-[#2563EB] transition">{t.title}</h3>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold shrink-0 ${tc.badge}`}>{t.status?.replace('_', ' ')}</span>
              </div>
              <p className="text-xs text-gray-400 mb-1">Project: {t.projectId?.title || '—'}</p>
              {t.description && <p className="text-xs text-gray-400 line-clamp-2 mb-3">{t.description}</p>}
              <div className="pt-3 border-t border-[#E5E7EB]"><span className="text-xs text-[#2563EB] font-medium flex items-center gap-1 group-hover:gap-1.5 transition-all">Update Task <FiArrowRight size={11} /></span></div>
            </Link>
          ); })}
        </div>
      )}
    </div>
  );
}
