import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiUsers, FiClock } from 'react-icons/fi';
import StatCard from '../../components/StatCard';
import AppointmentCard from '../../components/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { APPOINTMENT_STATUS } from '../../utils/constants';

export default function DoctorDashboard() {
  const { user, profile } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!profile?.id) {
        setLoading(false);
        return;
      }
      try {
        // Backend exposes GET /appointments/patient/{id} only; doctor list not available yet
        setAppointments([]);
      } catch {
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [profile?.id]);

  const today = new Date().toISOString().split('T')[0];
  const todayCount = appointments.filter(
    (a) => (a.appointmentDate || a.appointment_date) === today && a.status === APPOINTMENT_STATUS.SCHEDULED
  ).length;

  return (
    <>
      <header>
        <h1 className="page-title">Dr. {user?.name?.split(' ').slice(-1)[0] || user?.name}</h1>
        <p className="page-subtitle">{profile?.specialization} · {profile?.hospital}</p>
      </header>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        <li><StatCard title="Today's appointments" value={todayCount} icon={FiCalendar} /></li>
        <li><StatCard title="Total scheduled" value={appointments.filter((a) => a.status === APPOINTMENT_STATUS.SCHEDULED).length} icon={FiClock} color="green" /></li>
        <li><StatCard title="All time" value={appointments.length} icon={FiUsers} color="amber" /></li>
      </ul>
      <section className="mt-10">
        <h2 className="text-lg font-semibold">Recent appointments</h2>
        {loading ? (
          <p className="flex justify-center py-12"><LoadingSpinner size="lg" /></p>
        ) : (
          <ul className="mt-4 space-y-4">
            {appointments.slice(0, 5).map((a) => (
              <li key={a.id}><AppointmentCard appointment={a} /></li>
            ))}
          </ul>
        )}
        <Link to="/doctor/appointments" className="mt-4 inline-block text-sm text-primary-600 hover:underline">
          View all →
        </Link>
      </section>
    </>
  );
}
