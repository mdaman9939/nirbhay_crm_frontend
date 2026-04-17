import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiFolder, FiCheckSquare, FiClock, FiCheck, FiEye, FiThumbsUp } from 'react-icons/fi';

const statusBadge = {
  LEAD: 'bg-amber-50 text-amber-700',
  APPROVED: 'bg-green-50 text-[#10B981]',
  SITE_VISIT: 'bg-blue-50 text-[#2563EB]',
  MEASUREMENT: 'bg-violet-50 text-violet-700',
  INSTALLATION: 'bg-orange-50 text-orange-700',
  COMPLETED: 'bg-green-50 text-[#10B981]',
  REJECTED: 'bg-red-50 text-red-600',
};

export default function StateHeadDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  useEffect(() => { fetchProjects(); }, []);
  const fetchProjects = async () => {
    try { const res = await API.get('/projects'); setProjects(res.data); } catch {}
    finally { setLoading(false); }
  };
  const handleApprove = async (id) => {
    try { await API.put(`/projects/${id}/approve`, { action: 'approve' }); setToast('Project approved!'); fetchProjects(); }
    catch { setToast('Failed to approve'); }
    setTimeout(() => setToast(''), 3000);
  };

  const stats = {
    total: projects.length,
    approved: projects.filter((p) => p.status === 'APPROVED').length,
    pending: projects.filter((p) => p.status === 'LEAD').length,
    completed: projects.filter((p) => p.status === 'COMPLETED').length,
  };
  const cards = [
    { label: 'Total Projects', value: stats.total, icon: FiFolder, color: 'text-[#2563EB]', bg: 'bg-blue-50' },
    { label: 'Approved', value: stats.approved, icon: FiCheck, color: 'text-[#10B981]', bg: 'bg-green-50' },
    { label: 'Pending', value: stats.pending, icon: FiClock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Completed', value: stats.completed, icon: FiCheckSquare, color: 'text-[#10B981]', bg: 'bg-green-50' },
  ];

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-[3px] border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      {toast && <div className="fixed top-4 right-4 z-50 px-4 py-2.5 bg-[#10B981] text-white text-sm font-medium rounded-xl shadow-lg animate-slide-in-right">{toast}</div>}

      <div>
        <h1 className="text-2xl font-bold text-[#1E293B]">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-0.5">Overview of all projects</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl border border-[#E5E7EB] p-5 card-hover">
            <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center mb-3`}>
              <c.icon className={c.color} size={18} />
            </div>
            <p className="text-2xl font-bold text-[#1E293B]">{c.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E7EB]">
          <h2 className="text-base font-semibold text-[#1E293B]">All Projects</h2>
        </div>
        <div className="hidden md:block">
          <table className="w-full">
            <thead><tr className="border-b border-[#E5E7EB]">
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase">Project</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase">Client</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase">Date</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-[#E5E7EB]/50">
              {projects.map((p) => (
                <tr key={p._id} className="hover:bg-[#F8FAFC] transition">
                  <td className="px-5 py-3.5"><p className="text-sm font-medium text-[#1E293B]">{p.title}</p><p className="text-xs text-gray-400">{p.location || '—'}</p></td>
                  <td className="px-5 py-3.5 text-sm text-gray-500">{p.clientName}</td>
                  <td className="px-5 py-3.5"><span className={`inline-block px-2.5 py-1 rounded-lg text-[11px] font-semibold ${statusBadge[p.status] || 'bg-gray-50 text-gray-500'}`}>{p.status}</span></td>
                  <td className="px-5 py-3.5 text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <Link to={`/state-head/projects/${p._id}`} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#2563EB] bg-blue-50 rounded-lg hover:bg-blue-100 transition"><FiEye size={12} /> View</Link>
                      {p.status === 'LEAD' && <button onClick={() => handleApprove(p._id)} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#10B981] bg-green-50 rounded-lg hover:bg-green-100 transition"><FiThumbsUp size={12} /> Approve</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden divide-y divide-[#E5E7EB]/50">
          {projects.map((p) => (
            <div key={p._id} className="p-4 space-y-2">
              <div className="flex items-start justify-between">
                <div><p className="text-sm font-medium text-[#1E293B]">{p.title}</p><p className="text-xs text-gray-400 mt-0.5">{p.clientName}</p></div>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${statusBadge[p.status]}`}>{p.status}</span>
              </div>
              <div className="flex gap-2">
                <Link to={`/state-head/projects/${p._id}`} className="flex-1 text-center py-2 bg-blue-50 text-[#2563EB] rounded-lg text-xs font-medium">View</Link>
                {p.status === 'LEAD' && <button onClick={() => handleApprove(p._id)} className="flex-1 text-center py-2 bg-green-50 text-[#10B981] rounded-lg text-xs font-medium">Approve</button>}
              </div>
            </div>
          ))}
        </div>
        {projects.length === 0 && <div className="py-16 text-center"><FiFolder className="mx-auto text-gray-200 mb-2" size={40} /><p className="text-gray-400 text-sm">No projects yet</p></div>}
      </div>
    </div>
  );
}
