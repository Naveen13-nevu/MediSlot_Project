import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiClock, FiUsers } from 'react-icons/fi';

const features = [
  { icon: FiShield, title: 'Verified Doctors', desc: 'Board-certified specialists' },
  { icon: FiClock, title: 'Instant Booking', desc: 'Real-time slot availability' },
  { icon: FiUsers, title: 'Patient First', desc: 'Secure health records' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full bg-primary-100 px-4 py-1 text-sm font-medium text-primary-700">
              Healthcare made simple
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Book appointments with{' '}
              <span className="text-primary-600">trusted doctors</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              MediSlot connects you with top healthcare professionals. Search, compare, and book appointments in minutes — no phone calls required.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary">
                Book Appointment <FiArrowRight />
              </Link>
              <Link to="/register" className="btn-secondary">
                Browse Doctors
              </Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {features.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="text-sm text-slate-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-2xl shadow-primary-500/25">
              <div className="flex h-full flex-col items-center justify-center p-8 text-white">
                <div className="rounded-2xl bg-white/10 p-8 backdrop-blur">
                  <p className="text-5xl font-bold">24/7</p>
                  <p className="mt-2 text-lg opacity-90">Online booking available</p>
                </div>
                <div className="mt-8 grid w-full grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/20 p-4 text-center backdrop-blur">
                    <p className="text-2xl font-bold">500+</p>
                    <p className="text-sm opacity-80">Doctors</p>
                  </div>
                  <div className="rounded-xl bg-white/20 p-4 text-center backdrop-blur">
                    <p className="text-2xl font-bold">50k+</p>
                    <p className="text-sm opacity-80">Patients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
