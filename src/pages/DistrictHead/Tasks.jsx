import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { FiPlus, FiX, FiCheckSquare } from 'react-icons/fi';

const taskBadge = {
  PENDING: { style: 'bg-amber-50 text-amber-700', bar: 'bg-amber-400 w-[15%]' },
  IN_PROGRESS: { style: 'bg-blue-50 text-[#2563EB]', bar: 'bg-[#2563EB] w-1/2' },
  COMPLETED: { style: 'bg-green-50 text-[#10B981]', bar: 'bg-[#10B981] w-full' },
};

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [fieldWorkers, setFieldWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ title: '', description: '', projectId: '', assignedTo: '' });

  useEffect(() => { fetchData(); }, []);
  const fetchData = async () => { try { const [t,p,u] = await Promise.all([API.get('/tasks'),API.get('/projects'),API.get('/auth/users')]); setTasks(t.data); setProjects(p.data); setFieldWorkers(u.data); } catch {} finally { setLoading(false); } };
  const handleSubmit = async (e) => { e.preventDefault(); try { await API.post('/tasks', form); setToast('Task created!'); setShowForm(false); setForm({ title:'', description:'', projectId:'', assignedTo:'' }); fetchData(); } catch (err) { setToast(err.response?.data?.message || 'Failed'); } setTimeout(() => setToast(''), 3000); };

  const grouped = tasks.reduce((acc, t) => { const n = t.projectId?.title || 'Unassigned'; if (!acc[n]) acc[n] = []; acc[n].push(t); return acc; }, {});

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-[3px] border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" /></div>;

  return (
    <div>
      {toast && <div className="fixed top-4 right-4 z-50 px-4 py-2.5 bg-[#2563EB] text-white text-sm font-medium rounded-xl shadow-lg animate-slide-in-right">{toast}</div>}

      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-[#1E293B]">Tasks</h1><p className="text-sm text-gray-400 mt-0.5">{tasks.length} total</p></div>
        <button onClick={() => setShowForm(!showForm)} className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition ${showForm ? 'bg-gray-100 text-gray-600' : 'bg-[#2563EB] text-white hover:bg-blue-600'}`}>
          {showForm ? <><FiX size={14}/> Cancel</> : <><FiPlus size={14}/> New Task</>}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 mb-6 animate-slide-down">
          <h2 className="text-sm font-semibold text-[#1E293B] mb-4">Create New Task</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Title</label>
                <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})}
                  className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none" placeholder="Task title" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Project</label>
                <select required value={form.projectId} onChange={(e) => setForm({...form, projectId: e.target.value})}
                  className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none">
                  <option value="">Select Project</option>
                  {projects.map((p) => <option key={p._id} value={p._id}>{p.title}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})}
                className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none resize-none" rows={3} placeholder="Optional" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Assign To</label>
              <select value={form.assignedTo} onChange={(e) => setForm({...form, assignedTo: e.target.value})}
                className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none">
                <option value="">Select Field Worker</option>
                {fieldWorkers.map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}
              </select>
            </div>
            <button type="submit" className="px-5 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition">Create Task</button>
          </form>
        </div>
      )}

      {Object.keys(grouped).length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E5E7EB] py-16 text-center"><FiCheckSquare className="mx-auto text-gray-200 mb-2" size={40} /><p className="text-gray-400 text-sm">No tasks yet</p></div>
      ) : (
        <div className="space-y-4">
          {Object.entries(grouped).map(([name, items]) => (
            <div key={name} className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
              <div className="px-5 py-3 bg-[#F8FAFC] border-b border-[#E5E7EB]"><h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{name}</h3></div>
              <div className="divide-y divide-[#E5E7EB]/50">
                {items.map((t) => { const tb = taskBadge[t.status] || taskBadge.PENDING; return (
                  <div key={t._id} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#1E293B]">{t.title}</p>
                      {t.description && <p className="text-xs text-gray-400 mt-0.5 truncate">{t.description}</p>}
                      <p className="text-xs text-gray-400 mt-0.5">Assigned: {t.assignedTo?.name || '—'}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${tb.style}`}>{t.status?.replace('_',' ')}</span>
                      <div className="w-16 bg-gray-100 rounded-full h-1.5"><div className={`h-1.5 rounded-full ${tb.bar}`} /></div>
                    </div>
                  </div>
                ); })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
