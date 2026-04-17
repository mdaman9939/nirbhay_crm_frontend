import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiArrowLeft, FiUser, FiPhone, FiMapPin } from 'react-icons/fi';

export default function CreateProject() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', clientName: '', clientPhone: '', location: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await API.post('/projects', form); setToast('Project created!'); setTimeout(() => navigate('/sales/dashboard'), 1500); }
    catch (err) { setError(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="animate-slide-up">
      {toast && <div className="fixed top-4 right-4 z-50 px-4 py-2.5 bg-[#10B981] text-white text-sm font-medium rounded-xl shadow-lg animate-slide-in-right">{toast}</div>}
      <Link to="/sales/dashboard" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#2563EB] mb-5 transition group">
        <FiArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> Back
      </Link>

      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
          <h1 className="text-lg font-bold text-[#1E293B] mb-5">Create New Project</h1>
          {error && <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Project Title</label>
              <input type="text" name="title" required value={form.title} onChange={handleChange}
                className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none" placeholder="Enter title" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Description</label>
              <textarea name="description" value={form.description} onChange={handleChange}
                className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none resize-none" rows={3} placeholder="Describe the project" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Client Name</label>
                <div className="relative"><FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input type="text" name="clientName" required value={form.clientName} onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none" placeholder="Full name" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone</label>
                <div className="relative"><FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input type="tel" name="clientPhone" value={form.clientPhone} onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none" placeholder="+91 XXXXXXXXXX" />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Location</label>
              <div className="relative"><FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input type="text" name="location" value={form.location} onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-sm text-[#1E293B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none" placeholder="Project location" />
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={loading} className="flex-1 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition disabled:opacity-50 flex items-center justify-center">
                {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Project'}
              </button>
              <button type="button" onClick={() => navigate('/sales/dashboard')} className="px-5 py-2.5 border border-[#E5E7EB] text-gray-500 rounded-xl text-sm font-medium hover:bg-[#F8FAFC] transition">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
