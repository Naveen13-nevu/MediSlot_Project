import { useState } from 'react';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import doctorService from '../../services/doctorService';
import { getErrorMessage } from '../../services/api';

export default function ManageAvailability() {
  const { profile, user, loadProfile } = useAuth();
  const [availability, setAvailability] = useState(profile?.availability || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profile?.id) {
      toast.error('Doctor profile not found');
      return;
    }
    setLoading(true);
    try {
      await doctorService.update(profile.id, {
        specialization: profile.specialization,
        experience: profile.experience ?? 0,
        hospital: profile.hospital,
        availability,
        consultationFee: profile.consultationFee ?? 100,
      });
      await loadProfile({ role: 'DOCTOR', userId: user?.userId });
      toast.success('Availability updated');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header>
        <h1 className="page-title">Manage Availability</h1>
        <p className="page-subtitle">Set your working hours for patients to book</p>
      </header>
      <form onSubmit={handleSubmit} className="card mt-8 max-w-lg space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Availability schedule</span>
          <textarea
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="input-field min-h-[120px]"
            placeholder="e.g. Mon-Fri 09:00-17:00, Sat 10:00-14:00"
            required
          />
        </label>
        <p className="text-xs text-slate-500">Describe your weekly schedule so patients know when you are available.</p>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? <LoadingSpinner size="sm" className="text-white" /> : 'Save changes'}
        </button>
      </form>
    </>
  );
}
