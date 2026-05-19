import { FiCalendar, FiClock, FiUser } from 'react-icons/fi';
import { APPOINTMENT_STATUS } from '../utils/constants';

const statusStyles = {
  [APPOINTMENT_STATUS.SCHEDULED]: 'bg-blue-50 text-blue-700',
  [APPOINTMENT_STATUS.COMPLETED]: 'bg-emerald-50 text-emerald-700',
  [APPOINTMENT_STATUS.CANCELLED]: 'bg-slate-100 text-slate-600',
};

export default function AppointmentCard({ appointment, onCancel, showCancel = false }) {
  const status = appointment.status || APPOINTMENT_STATUS.SCHEDULED;
  return (
    <article className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[status] || statusStyles.SCHEDULED}`}>
            {status}
          </span>
          <span className="text-sm text-slate-400">#{appointment.id}</span>
        </div>
        <p className="flex items-center gap-2 font-medium text-slate-900">
          <FiUser className="h-4 w-4 text-slate-400" />
          Dr. {appointment.doctorName || `ID ${appointment.doctorId}`}
        </p>
        <p className="flex items-center gap-2 text-sm text-slate-600">
          <FiCalendar className="h-4 w-4 text-slate-400" />
          {appointment.appointmentDate || appointment.appointment_date}
        </p>
        <p className="flex items-center gap-2 text-sm text-slate-600">
          <FiClock className="h-4 w-4 text-slate-400" />
          {appointment.slot}
        </p>
      </div>
      {showCancel && status === APPOINTMENT_STATUS.SCHEDULED && onCancel && (
        <button type="button" onClick={() => onCancel(appointment.id)} className="btn-secondary shrink-0 text-red-600 hover:border-red-200 hover:bg-red-50">
          Cancel
        </button>
      )}
    </article>
  );
}
