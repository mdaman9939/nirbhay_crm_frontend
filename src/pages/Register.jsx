import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiMap, FiUserPlus } from 'react-icons/fi';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user', assignedDistrict: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setSuccess(''); setLoading(true);
    try {
      const data = { ...form };
      if (!data.assignedDistrict) delete data.assignedDistrict;
      await register(data);
      setSuccess('Account created! Redirecting...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) { setError(err.response?.data?.message || 'Registration failed.'); }
    finally { setLoading(false); }
  };

  const roles = [
    { value: 'user', label: 'Field Worker' },
    { value: 'sales', label: 'Sales' },
    { value: 'district_head', label: 'District Head' },
    { value: 'state_head', label: 'State Head' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-8">
      <div className="w-full max-w-md animate-scale-in">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#2563EB] mb-4">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <h1 className="text-2xl font-bold text-[#1E293B]">Create Account</h1>
          <p className="text-gray-400 text-sm mt-1">Join CRM Suite</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-sm">
          {error && <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm animate-slide-down">{error}</div>}
          {success && <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 text-[#10B981] rounded-xl text-sm animate-slide-down">{success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                  <input type="text" name="name" required value={form.name} onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-[#1E293B] text-sm placeholder-gray-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none transition"
                    placeholder="John Doe" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Email</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                  <input type="email" name="email" required value={form.email} onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-[#1E293B] text-sm placeholder-gray-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none transition"
                    placeholder="you@email.com" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                <input type="password" name="password" required minLength={6} value={form.password} onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-[#1E293B] text-sm placeholder-gray-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none transition"
                  placeholder="Min 6 characters" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Select Role</label>
              <div className="grid grid-cols-4 gap-2">
                {roles.map((r) => (
                  <button key={r.value} type="button" onClick={() => setForm({ ...form, role: r.value })}
                    className={`py-2.5 rounded-xl text-[11px] font-medium border transition-all text-center ${
                      form.role === r.value
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-[#F8FAFC] border-[#E5E7EB] text-gray-500 hover:border-[#2563EB] hover:text-[#2563EB]'
                    }`}>
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                District <span className="text-gray-300">(optional)</span>
              </label>
              <div className="relative">
                <FiMap className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                <input type="text" name="assignedDistrict" value={form.assignedDistrict} onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-[#1E293B] text-sm placeholder-gray-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none transition"
                  placeholder="e.g. District A" />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 bg-[#2563EB] text-white rounded-xl text-sm font-semibold hover:bg-blue-600 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-1">
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><FiUserPlus size={16} /> Create Account</>}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-[#2563EB] font-medium hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
