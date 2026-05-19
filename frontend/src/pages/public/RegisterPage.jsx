import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../utils/constants';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ROLES.PATIENT,
    age: '',
    gender: '',
    phone: '',
    specialization: '',
    hospital: '',
  });
  const [loading, setLoading] = useState(false);
  const { register, getDashboardPath } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const authUser = await register(form);
      navigate(getDashboardPath(authUser.role), { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-lg px-4 py-12">
      <header className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500">Join MediSlot today</p>
      </header>
      <form onSubmit={handleSubmit} className="card mt-8 space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">I am a</span>
          <select name="role" value={form.role} onChange={handleChange} className="input-field">
            <option value={ROLES.PATIENT}>Patient</option>
            <option value={ROLES.DOCTOR}>Doctor</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Full name</span>
          <input name="name" value={form.name} onChange={handleChange} className="input-field" required />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Email</span>
          <input type="email" name="email" value={form.email} onChange={handleChange} className="input-field" required />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Password</span>
          <input type="password" name="password" value={form.password} onChange={handleChange} className="input-field" required />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Confirm password</span>
          <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="input-field" required />
        </label>
        {form.role === ROLES.PATIENT && (
          <>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Age</span>
              <input type="number" name="age" value={form.age} onChange={handleChange} className="input-field" min="1" max="120" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Gender</span>
              <select name="gender" value={form.gender} onChange={handleChange} className="input-field">
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Phone</span>
              <input name="phone" value={form.phone} onChange={handleChange} className="input-field" />
            </label>
          </>
        )}
        {form.role === ROLES.DOCTOR && (
          <>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Specialization</span>
              <input name="specialization" value={form.specialization} onChange={handleChange} className="input-field" required />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Hospital</span>
              <input name="hospital" value={form.hospital} onChange={handleChange} className="input-field" />
            </label>
          </>
        )}
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? <LoadingSpinner size="sm" className="text-white" /> : 'Create account'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account? <Link to="/login" className="text-primary-600 hover:underline">Sign in</Link>
      </p>
    </section>
  );
}
