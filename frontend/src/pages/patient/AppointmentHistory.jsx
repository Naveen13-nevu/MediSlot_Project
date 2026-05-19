import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AppointmentCard from '../../components/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import appointmentService from '../../services/appointmentService';
import patientService from '../../services/patientService';
import { getErrorMessage } from '../../services/api';

export default function AppointmentHistory() {
  const { profile } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    let patientId = profile?.id;
    if (!patientId) {
      try {
        const { data } = await patientService.getMe();
        patientId = data.id;
      } catch {
        setLoading(false);
        return;
      }
    }
    try {
      const { data } = await appointmentService.getByPatient(patientId);
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [profile?.id]);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await appointmentService.cancel(id);
      toast.success('Appointment cancelled');
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <header>
        <h1 className="page-title">My Appointments</h1>
        <p className="page-subtitle">View and manage your booking history</p>
      </header>
      {loading ? (
        <p className="flex justify-center py-16"><LoadingSpinner size="lg" /></p>
      ) : appointments.length === 0 ? (
        <p className="card mt-8 text-center text-slate-500">No appointments yet.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {appointments.map((a) => (
            <li key={a.id}>
              <AppointmentCard appointment={a} showCancel onCancel={handleCancel} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
