import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiArrowLeft, FiUser, FiPhone, FiMapPin, FiCalendar, FiCheck, FiX, FiTrash2, FiChevronRight } from 'react-icons/fi';

const statusBadge = {
  LEAD: 'bg-amber-50 text-amber-700', APPROVED: 'bg-green-50 text-[#10B981]', SITE_VISIT: 'bg-blue-50 text-[#2563EB]',
  MEASUREMENT: 'bg-violet-50 text-violet-700', INSTALLATION: 'bg-orange-50 text-orange-700', COMPLETED: 'bg-green-50 text-[#10B981]', REJECTED: 'bg-red-50 text-red-600',
};
const taskBadge = { PENDING: 'bg-amber-50 text-amber-700', IN_PROGRESS: 'bg-blue-50 text-[#2563EB]', COMPLETED: 'bg-green-50 text-[#10B981]' };
const stages = ['SITE_VISIT', 'MEASUREMENT', 'INSTALLATION', 'COMPLETED'];

export default function ProjectDetails() {
  const { id } = useParams(); const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [districtHeads, setDistrictHeads] = useState([]);
  const [selectedDH, setSelectedDH] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: '', type: '' });

  useEffect(() => { fetchProject(); fetchDistrictHeads(); fetchTasks(); }, [id]);
  const showToast = (message, type = 'success') => { setToast({ message, type }); setTimeout(() => setToast({ message: '', type: '' }), 3000); };
  const fetchProject = async () => { try { const r = await API.get(`/projects/${id}`); setProject(r.data); } catch { showToast('Failed to load', 'error'); } finally { setLoading(false); } };
  const fetchDistrictHeads = async () => { try { const r = await API.get('/auth/district-heads'); setDistrictHeads(r.data); } catch {} };
  const fetchTasks = async () => { try { const r = await API.get(`/tasks/project/${id}`); setTasks(r.data); } catch {} };

  const handleApproveReject = async (action) => { try { await API.put(`/projects/${id}/approve`, { action }); showToast(`Project ${action}ed`); fetchProject(); } catch { showToast('Failed', 'error'); } };
  const handleStage = async (status) => { try { await API.put(`/projects/${id}/status`, { status }); showToast(`Stage: ${status}`); fetchProject(); } catch { showToast('Failed', 'error'); } };
  const handleAssignDH = async () => { if (!selectedDH) return; try { await API.put(`/projects/${id}/assign`, { districtHeadId: selectedDH }); showToast('Assigned!'); fetchProject(); } catch { showToast('Failed', 'error'); } };
  const handleDelete = async () => { if (!window.confirm('Delete this project?')) return; try { await API.delete(`/projects/${id}`); showToast('Deleted'); setTimeout(() => navigate('/state-head/dashboard'), 1000); } catch { showToast('Failed', 'error'); } };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-[3px] border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" /></div>;
  if (!project) return <div className="text-center py-20"><p className="text-gray-400">Project not found</p><Link to="/state-head/dashboard" className="text-sm text-[#2563EB] mt-2 inline-block">Go back</Link></div>;

  return (
    <div className="animate-slide-up">
      {toast.message && <div className={`fixed top-4 right-4 z-50 px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-white animate-slide-in-right ${toast.type === 'error' ? 'bg-red-500' : 'bg-[#10B981]'}`}>{toast.message}</div>}

      <Link to="/state-head/dashboard" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#2563EB] mb-5 transition group">
        <FiArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> Back
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#1E293B]">{project.title}</h1>
          {project.description && <p className="text-sm text-gray-400 mt-1 max-w-xl">{project.description}</p>}
        </div>
        <span className={`self-start px-3 py-1.5 rounded-lg text-xs font-semibold ${statusBadge[project.status]}`}>{project.status}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Info */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
            <h2 className="text-sm font-semibold text-[#1E293B] mb-4">Project Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { icon: FiUser, label: 'Client', value: project.clientName },
                { icon: FiPhone, label: 'Phone', value: project.clientPhone || '—' },
                { icon: FiMapPin, label: 'Location', value: project.location || '—' },
                { icon: FiUser, label: 'Created By', value: project.createdBy?.name || '—' },
                { icon: FiUser, label: 'Assigned DH', value: project.assignedDistrictHead?.name || 'Not assigned' },
                { icon: FiCalendar, label: 'Created', value: new Date(project.createdAt).toLocaleDateString() },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon size={14} className="text-gray-400" />
                  </div>
                  <div><p className="text-[10px] font-medium text-gray-400 uppercase">{item.label}</p><p className="text-sm text-[#1E293B]">{item.value}</p></div>
                </div>
              ))}
            </div>
          </div>

          {/* Stages */}
          {project.status !== 'LEAD' && project.status !== 'REJECTED' && (
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
              <h2 className="text-sm font-semibold text-[#1E293B] mb-3">Stage Progression</h2>
              <div className="flex flex-wrap gap-2">
                {stages.map((s) => (
                  <button key={s} onClick={() => handleStage(s)} disabled={project.status === s}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border transition flex items-center gap-1.5 ${project.status === s ? 'bg-blue-50 text-[#2563EB] border-blue-200' : 'bg-white text-gray-500 border-[#E5E7EB] hover:border-[#2563EB] hover:text-[#2563EB]'}`}>
                    <FiChevronRight size={12} /> {s.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tasks */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
            <h2 className="text-sm font-semibold text-[#1E293B] mb-3">Tasks ({tasks.length})</h2>
            {tasks.length === 0 ? <p className="text-sm text-gray-400">No tasks yet</p> : (
              <div className="space-y-2">{tasks.map((t) => (
                <div key={t._id} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg">
                  <div><p className="text-sm font-medium text-[#1E293B]">{t.title}</p><p className="text-xs text-gray-400">Assigned: {t.assignedTo?.name || '—'}</p></div>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${taskBadge[t.status]}`}>{t.status}</span>
                </div>
              ))}</div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          {project.status === 'LEAD' && (
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
              <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Approval</h3>
              <div className="flex gap-2">
                <button onClick={() => handleApproveReject('approve')} className="flex-1 py-2.5 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition flex items-center justify-center gap-1.5"><FiCheck size={14} /> Approve</button>
                <button onClick={() => handleApproveReject('reject')} className="flex-1 py-2.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition flex items-center justify-center gap-1.5"><FiX size={14} /> Reject</button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Assign District Head</h3>
            <select value={selectedDH} onChange={(e) => setSelectedDH(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none mb-2.5">
              <option value="">Select District Head</option>
              {districtHeads.map((dh) => <option key={dh._id} value={dh._id}>{dh.name}</option>)}
            </select>
            <button onClick={handleAssignDH} disabled={!selectedDH} className="w-full py-2.5 bg-[#2563EB] text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition disabled:opacity-40">Assign</button>
          </div>

          <div className="bg-white rounded-xl border border-red-100 p-5">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-2">Danger Zone</h3>
            <p className="text-xs text-gray-400 mb-3">This cannot be undone.</p>
            <button onClick={handleDelete} className="w-full py-2.5 bg-white border border-red-200 text-red-500 rounded-lg text-sm font-medium hover:bg-red-50 transition flex items-center justify-center gap-1.5"><FiTrash2 size={14} /> Delete Project</button>
          </div>
        </div>
      </div>
    </div>
  );
}
