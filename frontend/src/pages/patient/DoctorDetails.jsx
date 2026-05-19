import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiStar, FiMapPin, FiDollarSign, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/LoadingSpinner';
import doctorService from '../../services/doctorService';

export default function DoctorDetails() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await doctorService.getById(id);
        setDoctor(data);
      } catch {
        toast.error('Doctor not found');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <p className="flex justify-center py-16"><LoadingSpinner size="lg" /></p>;
  if (!doctor) return <p className="text-center text-slate-500">Doctor not found</p>;

  const name = doctor.doctorName || doctor.name || `Doctor #${doctor.id}`;

  return (
    <article className="max-w-3xl">
      <section className="card">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary-100 text-3xl font-bold text-primary-700">
            {name.charAt(0)}
          </span>
          <span>
            <h1 className="text-2xl font-bold text-slate-900">{name}</h1>
            <p className="text-lg text-primary-600">{doctor.specialization}</p>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
              <li className="flex items-center gap-1"><FiStar className="text-amber-400" /> {doctor.rating ?? '4.5'}</li>
              <li>{doctor.experience} years experience</li>
              <li className="flex items-center gap-1"><FiDollarSign /> ${doctor.consultationFee ?? doctor.consultation_fee}</li>
            </ul>
          </span>
        </header>
        {doctor.hospital && (
          <p className="mt-6 flex items-center gap-2 text-slate-600">
            <FiMapPin /> {doctor.hospital}
          </p>
        )}
        {doctor.availability && (
          <p className="mt-2 flex items-center gap-2 text-slate-600">
            <FiClock /> {doctor.availability}
          </p>
        )}
        <Link to={`/patient/book/${doctor.id}`} className="btn-primary mt-8 inline-flex">
          Book Appointment
        </Link>
      </section>
    </article>
  );
}
