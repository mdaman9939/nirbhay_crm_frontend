import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiArrowLeft, FiMapPin, FiUpload, FiCheck } from 'react-icons/fi';

const taskBadge = { PENDING: 'bg-amber-50 text-amber-700', IN_PROGRESS: 'bg-blue-50 text-[#2563EB]', COMPLETED: 'bg-green-50 text-[#10B981]' };

export default function TaskUpdate() {
  const { id } = useParams(); const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ message: '', type: '' });
  const [status, setStatus] = useState('');
  const [remarks, setRemarks] = useState('');
  const [images, setImages] = useState([]);
  const [gps, setGps] = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);

  useEffect(() => { fetchTask(); }, [id]);
  const fetchTask = async () => { try { const r = await API.get(`/tasks/${id}`); setTask(r.data); setStatus(r.data.status || 'PENDING'); setRemarks(r.data.remarks || ''); } catch { showToast('Failed to load', 'error'); } finally { setLoading(false); } };
  const showToast = (message, type = 'success') => { setToast({ message, type }); setTimeout(() => setToast({ message: '', type: '' }), 3000); };

  const handleGetLocation = () => {
    if (!navigator.geolocation) { showToast('Not supported', 'error'); return; }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setGps({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }); setGpsLoading(false); showToast('Location captured'); },
      (err) => { showToast(`Error: ${err.message}`, 'error'); setGpsLoading(false); }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSubmitting(true);
    try {
      const fd = new FormData(); fd.append('status', status); fd.append('remarks', remarks);
      if (gps) fd.append('gpsLocation', JSON.stringify(gps));
      for (let i = 0; i < images.length; i++) fd.append('images', images[i]);
      await API.put(`/tasks/${id}/update`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      showToast('Task updated!'); setTimeout(() => navigate('/user/dashboard'), 1500);
    } catch (err) { showToast(err.response?.data?.message || 'Failed', 'error'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-[3px] border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" /></div>;
  if (!task) return <div className="text-center py-20"><p className="text-gray-400">Task not found</p><Link to="/user/dashboard" className="text-sm text-[#2563EB] mt-2 inline-block">Go back</Link></div>;

  return (
    <div className="animate-slide-up">
      {toast.message && <div className={`fixed top-4 right-4 z-50 px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-white animate-slide-in-right ${toast.type === 'error' ? 'bg-red-500' : 'bg-[#10B981]'}`}>{toast.message}</div>}

      <Link to="/user/dashboard" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#2563EB] mb-5 transition group">
        <FiArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> Back
      </Link>

      <div className="max-w-lg mx-auto space-y-5">
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
          <h1 className="text-lg font-bold text-[#1E293B] mb-3">{task.title}</h1>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><p className="text-xs text-gray-400">Project</p><p className="text-[#1E293B] font-medium">{task.projectId?.title || '—'}</p></div>
            <div><p className="text-xs text-gray-400">Status</p><span className={`inline-block mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-semibold ${taskBadge[task.status]}`}>{task.status}</span></div>
          </div>
          {task.description && <p className="text-sm text-gray-400 mt-3 pt-3 border-t border-[#E5E7EB]">{task.description}</p>}
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
          <h2 className="text-sm font-semibold text-[#1E293B] mb-4">Update Task</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none">
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Upload Images</label>
              <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-[#E5E7EB] rounded-xl cursor-pointer hover:border-[#2563EB] hover:bg-blue-50/30 transition">
                <FiUpload className="text-gray-300 mb-1" size={20} />
                <span className="text-xs text-gray-400">{images.length > 0 ? `${images.length} file(s)` : 'Click to upload'}</span>
                <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => setImages(Array.from(e.target.files))} />
              </label>
              {images.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{images.map((f, i) => <span key={i} className="text-[10px] bg-[#F8FAFC] text-gray-500 px-2 py-1 rounded-md border border-[#E5E7EB]">{f.name}</span>)}</div>}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">GPS Location</label>
              <button type="button" onClick={handleGetLocation} disabled={gpsLoading}
                className="flex items-center gap-2 px-3 py-2.5 border border-[#E5E7EB] rounded-xl text-sm text-gray-500 hover:bg-[#F8FAFC] transition disabled:opacity-50">
                <FiMapPin size={14} />
                {gpsLoading ? 'Getting...' : gps ? 'Location captured' : 'Get Current Location'}
                {gps && <FiCheck className="text-[#10B981]" size={14} />}
              </button>
              {gps && <p className="text-[10px] text-gray-400 mt-1">Lat: {gps.latitude.toFixed(6)}, Lng: {gps.longitude.toFixed(6)}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Remarks</label>
              <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none resize-none" rows={3} placeholder="Add remarks..." />
            </div>

            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={submitting} className="flex-1 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition disabled:opacity-50 flex items-center justify-center">
                {submitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Submit Update'}
              </button>
              <button type="button" onClick={() => navigate('/user/dashboard')} className="px-5 py-2.5 border border-[#E5E7EB] text-gray-500 rounded-xl text-sm font-medium hover:bg-[#F8FAFC] transition">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
