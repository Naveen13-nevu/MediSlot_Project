import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiSearch, FiClock } from 'react-icons/fi';
import StatCard from '../../components/StatCard';
import AppointmentCard from '../../components/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import appointmentService from '../../services/appointmentService';
import patientService from '../../services/patientService';
import { APPOINTMENT_STATUS } from '../../utils/constants';

export default function PatientDashboard() {
  const { user, profile } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
      } catch {
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [profile?.id]);

  const upcoming = appointments.filter(
    (a) => a.status === APPOINTMENT_STATUS.SCHEDULED || a.status === APPOINTMENT_STATUS.CONFIRMED
  );

  return (
    <>
      <header>
        <h1 className="page-title">Welcome, {user?.name?.split(' ')[0]}</h1>
        <p className="page-subtitle">Manage your health appointments</p>
      </header>

      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        <li><StatCard title="Upcoming" value={upcoming.length} icon={FiCalendar} color="primary" /></li>
        <li><StatCard title="Total visits" value={appointments.length} icon={FiClock} color="green" /></li>
        <li>
          <Link to="/patient/doctors" className="card flex h-full items-center justify-center gap-2 font-medium text-primary-600 hover:bg-primary-50">
            <FiSearch className="h-5 w-5" /> Find a doctor
          </Link>
        </li>
      </ul>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">Upcoming appointments</h2>
        {loading ? (
          <p className="flex justify-center py-12"><LoadingSpinner size="lg" /></p>
        ) : upcoming.length === 0 ? (
          <p className="card mt-4 text-center text-slate-500">No upcoming appointments. <Link to="/patient/doctors" className="text-primary-600">Book one now</Link></p>
        ) : (
          <ul className="mt-4 space-y-4">
            {upcoming.slice(0, 3).map((a) => (
              <li key={a.id}><AppointmentCard appointment={a} /></li>
            ))}
          </ul>
        )}
        <Link to="/patient/appointments" className="mt-4 inline-block text-sm font-medium text-primary-600 hover:underline">
          View all appointments →
        </Link>
      </section>
    </>
  );
}
