import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiPlusCircle, FiFolder, FiCheck, FiClock } from 'react-icons/fi';

const statusBadge = {
  LEAD: 'bg-amber-50 text-amber-700', APPROVED: 'bg-green-50 text-[#10B981]', SITE_VISIT: 'bg-blue-50 text-[#2563EB]',
  MEASUREMENT: 'bg-violet-50 text-violet-700', INSTALLATION: 'bg-orange-50 text-orange-700', COMPLETED: 'bg-green-50 text-[#10B981]', REJECTED: 'bg-red-50 text-red-600',
};

export default function SalesDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const r = await API.get('/projects'); setProjects(r.data); } catch {} finally { setLoading(false); } })(); }, []);

  const stats = { total: projects.length, approved: projects.filter(p => p.status === 'APPROVED').length, pending: projects.filter(p => p.status === 'LEAD').length };
  const cards = [
    { label: 'Total Leads', value: stats.total, icon: FiFolder, color: 'text-[#2563EB]', bg: 'bg-blue-50' },
    { label: 'Approved', value: stats.approved, icon: FiCheck, color: 'text-[#10B981]', bg: 'bg-green-50' },
    { label: 'Pending', value: stats.pending, icon: FiClock, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-[3px] border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-[#1E293B]">Sales Dashboard</h1><p className="text-sm text-gray-400 mt-0.5">Manage your leads</p></div>
        <Link to="/sales/create-project" className="flex items-center gap-1.5 px-4 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition"><FiPlusCircle size={15} /> New Lead</Link>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6 stagger-children">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl border border-[#E5E7EB] p-5 card-hover">
            <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center mb-3`}><c.icon className={c.color} size={18} /></div>
            <p className="text-2xl font-bold text-[#1E293B]">{c.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E7EB]"><h2 className="text-base font-semibold text-[#1E293B]">My Leads</h2></div>
        {projects.length === 0 ? (
          <div className="py-16 text-center"><FiFolder className="mx-auto text-gray-200 mb-2" size={40} /><p className="text-gray-400 text-sm mb-2">No leads yet</p><Link to="/sales/create-project" className="text-sm text-[#2563EB] font-medium">Create your first lead</Link></div>
        ) : (
          <div className="divide-y divide-[#E5E7EB]/50">
            {projects.map((p) => (
              <div key={p._id} className="px-5 py-4 flex items-center justify-between hover:bg-[#F8FAFC] transition">
                <div><p className="text-sm font-medium text-[#1E293B]">{p.title}</p><p className="text-xs text-gray-400 mt-0.5">{p.clientName} &middot; {p.location || '—'}</p></div>
                <span className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${statusBadge[p.status]}`}>{p.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
