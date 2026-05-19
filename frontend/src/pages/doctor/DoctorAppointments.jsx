import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AppointmentCard from '../../components/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
export default function DoctorAppointments() {
  const { profile } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    const load = async () => {
      if (!profile?.id) {
        setLoading(false);
        return;
      }
      try {
        // Backend has no GET /appointments/doctor/{id} yet
        setAppointments([]);
      } catch {
        toast.error('Failed to load appointments');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [profile?.id]);

  const filtered = filter === 'ALL' ? appointments : appointments.filter((a) => a.status === filter);

  return (
    <>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span>
          <h1 className="page-title">Appointments</h1>
          <p className="page-subtitle">Your patient schedule</p>
        </span>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field w-full sm:w-40">
          <option value="ALL">All</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </header>
      {loading ? (
        <p className="flex justify-center py-16"><LoadingSpinner size="lg" /></p>
      ) : filtered.length === 0 ? (
        <p className="card mt-8 text-center text-slate-500">No appointments found.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {filtered.map((a) => (
            <li key={a.id}><AppointmentCard appointment={a} /></li>
          ))}
        </ul>
      )}
    </>
  );
}
