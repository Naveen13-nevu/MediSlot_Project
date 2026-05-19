import { Link } from 'react-router-dom';
import Hero from '../../components/Hero';
import { FiCheckCircle } from 'react-icons/fi';

const steps = [
  { step: '01', title: 'Create Account', desc: 'Register as a patient in under a minute' },
  { step: '02', title: 'Find a Doctor', desc: 'Search by specialty, hospital, or name' },
  { step: '03', title: 'Book Slot', desc: 'Pick a date and time that works for you' },
  { step: '04', title: 'Visit & Heal', desc: 'Attend your appointment and stay healthy' },
];

export default function LandingPage() {
  return (
    <>
      <Hero />
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-slate-900">How MediSlot works</h2>
          <p className="mt-3 text-center text-slate-600">Four simple steps to your next appointment</p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ step, title, desc }) => (
              <li key={step} className="rounded-xl border border-slate-100 p-6 text-center transition hover:shadow-md">
                <span className="text-4xl font-bold text-primary-100">{step}</span>
                <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-500">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-primary-600 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Ready to take control of your health?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-100">
            Join thousands of patients who book smarter with MediSlot.
          </p>
          <Link to="/register" className="mt-8 inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 shadow-sm hover:bg-primary-50">
            Get Started Free
          </Link>
        </div>
      </section>
      <section className="py-16">
        <ul className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {['HIPAA-conscious design', 'Encrypted data transmission', 'Role-based access control', '24/7 appointment management'].map((item) => (
            <li key={item} className="flex items-center gap-3">
              <FiCheckCircle className="h-6 w-6 shrink-0 text-primary-600" />
              <span className="font-medium text-slate-800">{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
