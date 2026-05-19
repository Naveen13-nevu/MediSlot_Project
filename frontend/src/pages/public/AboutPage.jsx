import { FiTarget, FiEye, FiAward } from 'react-icons/fi';

const values = [
  { icon: FiTarget, title: 'Our Mission', text: 'Make healthcare access simple, transparent, and available to everyone through technology.' },
  { icon: FiEye, title: 'Our Vision', text: 'Become the most trusted digital health platform for appointment scheduling worldwide.' },
  { icon: FiAward, title: 'Our Values', text: 'Patient safety, data privacy, and clinical excellence guide every decision we make.' },
];

export default function AboutPage() {
  return (
  <>
    <section className="bg-gradient-to-br from-primary-50 to-white py-16">
      <article className="mx-auto max-w-3xl px-4 text-center">
        <h1 className="page-title">About MediSlot</h1>
        <p className="page-subtitle mt-4">
          We bridge the gap between patients and healthcare providers with a modern, secure booking experience.
        </p>
      </article>
    </section>
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <ul className="grid gap-8 md:grid-cols-3">
        {values.map(({ icon: Icon, title, text }) => (
          <li key={title} className="card text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
              <Icon className="h-7 w-7" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  </>
  );
}
