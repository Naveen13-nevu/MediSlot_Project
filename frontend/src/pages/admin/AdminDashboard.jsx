import { useEffect, useState } from 'react';
import { FiUsers, FiUser, FiCalendar } from 'react-icons/fi';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import doctorService from '../../services/doctorService';
import patientService from '../../services/patientService';
export default function AdminDashboard() {
  const [stats, setStats] = useState({ doctors: 0, patients: 0, appointments: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [docRes, patRes] = await Promise.all([
          doctorService.getAll(),
          patientService.getAll(),
        ]);
        const doctors = Array.isArray(docRes.data) ? docRes.data : [];
        const patients = Array.isArray(patRes.data) ? patRes.data : [];
        setStats({ doctors: doctors.length, patients: patients.length, appointments: 0 });
      } catch {
        setStats({ doctors: 0, patients: 0, appointments: 0 });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className="flex justify-center py-16"><LoadingSpinner size="lg" /></p>;

  return (
    <>
      <header>
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Platform overview and analytics</p>
      </header>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        <li><StatCard title="Total Doctors" value={stats.doctors} icon={FiUser} color="primary" trend="+12% this month" /></li>
        <li><StatCard title="Total Patients" value={stats.patients} icon={FiUsers} color="green" trend="+8% this month" /></li>
        <li><StatCard title="Appointments" value={stats.appointments} icon={FiCalendar} color="amber" /></li>
      </ul>
      <section className="card mt-10">
        <h2 className="font-semibold text-slate-900">Reports snapshot</h2>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="pb-2">Metric</th>
              <th className="pb-2">Value</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            <tr className="border-b border-slate-50"><td className="py-3">Active doctors</td><td>{stats.doctors}</td></tr>
            <tr className="border-b border-slate-50"><td className="py-3">Registered patients</td><td>{stats.patients}</td></tr>
            <tr><td className="py-3">Total bookings</td><td>{stats.appointments}</td></tr>
          </tbody>
        </table>
      </section>
    </>
  );
}
