import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiFolder, FiMapPin, FiUser, FiArrowRight } from 'react-icons/fi';

const statusBadge = {
  LEAD: 'bg-amber-50 text-amber-700', APPROVED: 'bg-green-50 text-[#10B981]', SITE_VISIT: 'bg-blue-50 text-[#2563EB]',
  MEASUREMENT: 'bg-violet-50 text-violet-700', INSTALLATION: 'bg-orange-50 text-orange-700', COMPLETED: 'bg-green-50 text-[#10B981]', REJECTED: 'bg-red-50 text-red-600',
};

export default function DistrictHeadDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const r = await API.get('/projects'); setProjects(r.data); } catch {} finally { setLoading(false); } })(); }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-[3px] border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-[#1E293B]">My Projects</h1><p className="text-sm text-gray-400 mt-0.5">{projects.length} assigned</p></div>
        <Link to="/district-head/tasks" className="flex items-center gap-1.5 px-4 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">Manage Tasks <FiArrowRight size={14} /></Link>
      </div>
      {projects.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E5E7EB] py-16 text-center"><FiFolder className="mx-auto text-gray-200 mb-2" size={40} /><p className="text-gray-400 text-sm">No projects assigned yet</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
          {projects.map((p) => (
            <div key={p._id} className="bg-white rounded-xl border border-[#E5E7EB] p-5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#1E293B]">{p.title}</h3>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold shrink-0 ml-2 ${statusBadge[p.status]}`}>{p.status}</span>
              </div>
              <div className="space-y-1.5 text-xs text-gray-400 mb-4">
                <div className="flex items-center gap-1.5"><FiUser size={12} className="text-gray-300" /> {p.clientName}</div>
                <div className="flex items-center gap-1.5"><FiMapPin size={12} className="text-gray-300" /> {p.location || '—'}</div>
              </div>
              <div className="pt-3 border-t border-[#E5E7EB]">
                <Link to="/district-head/tasks" className="text-xs text-[#2563EB] font-medium hover:underline flex items-center gap-1">View Tasks <FiArrowRight size={11} /></Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
