import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import doctorService from '../../services/doctorService';
import patientService from '../../services/patientService';
import appointmentService from '../../services/appointmentService';
import { getErrorMessage } from '../../services/api';
import { TIME_SLOTS } from '../../utils/constants';

export default function BookAppointment() {
  const { doctorId } = useParams();
  const { profile, loadProfile } = useAuth();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    doctorService.getById(doctorId).then(({ data }) => setDoctor(data)).catch(() => toast.error('Doctor not found')).finally(() => setFetching(false));
  }, [doctorId]);

  const minDate = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let patientProfile = profile;
      if (!patientProfile?.id) {
        try {
          const { data } = await patientService.getMe();
          patientProfile = data;
          await loadProfile({ role: 'PATIENT', userId: data.userId });
        } catch {
          toast.error('Create your patient profile first (register with age, gender, phone).');
          setLoading(false);
          return;
        }
      }

      await appointmentService.book({
        doctorId: parseInt(doctorId, 10),
        appointmentDate: date,
        slot,
      });
      toast.success('Appointment booked successfully!');
      navigate('/patient/appointments');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p className="flex justify-center py-16"><LoadingSpinner size="lg" /></p>;

  return (
    <>
      <header>
        <h1 className="page-title">Book Appointment</h1>
        <p className="page-subtitle">with {doctor?.specialization ? `Dr. (${doctor.specialization})` : `Doctor #${doctorId}`}</p>
      </header>
      <form onSubmit={handleSubmit} className="card mt-8 max-w-md space-y-5">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Date</span>
          <input type="date" value={date} min={minDate} onChange={(e) => setDate(e.target.value)} className="input-field" required />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Time slot</span>
          <select value={slot} onChange={(e) => setSlot(e.target.value)} className="input-field" required>
            <option value="">Select a slot</option>
            {TIME_SLOTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? <LoadingSpinner size="sm" className="text-white" /> : 'Confirm Booking'}
        </button>
      </form>
    </>
  );
}
