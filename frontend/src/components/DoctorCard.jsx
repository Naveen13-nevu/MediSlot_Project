import { Link } from 'react-router-dom';
import { FiStar, FiMapPin, FiDollarSign } from 'react-icons/fi';

export default function DoctorCard({ doctor }) {
  const name = doctor.doctorName || doctor.name || doctor.specialization || `Doctor #${doctor.id}`;
  return (
    <article className="card group transition hover:border-primary-200 hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-xl font-bold text-primary-700">
          {name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-slate-900 group-hover:text-primary-600">{name}</h3>
          <p className="text-sm text-primary-600">{doctor.specialization}</p>
          {doctor.hospital && (
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
              <FiMapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{doctor.hospital}</span>
            </p>
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <span className="flex items-center gap-1">
          <FiStar className="h-4 w-4 text-amber-400" />
          {doctor.rating?.toFixed?.(1) ?? doctor.rating ?? '4.5'}
        </span>
        <span>{doctor.experience ?? 0} yrs exp.</span>
        <span className="flex items-center gap-1 font-medium text-slate-900">
          <FiDollarSign className="h-4 w-4" />
          ${doctor.consultationFee ?? doctor.consultation_fee ?? '—'}
        </span>
      </div>
      <Link
        to={`/patient/doctors/${doctor.id}`}
        className="btn-primary mt-4 w-full py-2 text-center text-sm"
      >
        View Profile
      </Link>
    </article>
  );
}
