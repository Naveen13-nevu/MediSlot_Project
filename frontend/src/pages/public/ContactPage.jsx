import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="page-title">Contact Us</h1>
        <p className="page-subtitle">We&apos;d love to hear from you</p>
      </header>
      <article className="grid gap-10 lg:grid-cols-2">
        <ul className="space-y-6">
          {[
            { icon: FiMail, label: 'Email', value: 'support@medislot.com' },
            { icon: FiPhone, label: 'Phone', value: '+1 (800) 123-4567' },
            { icon: FiMapPin, label: 'Address', value: '123 Health Avenue, Medical District, NY 10001' },
          ].map(({ icon: Icon, label, value }) => (
            <li key={label} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <p className="font-medium text-slate-900">{label}</p>
                <p className="text-sm text-slate-500">{value}</p>
              </span>
            </li>
          ))}
        </ul>
        <form onSubmit={handleSubmit} className="card space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Name</span>
            <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input type="email" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Subject</span>
            <input className="input-field" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Message</span>
            <textarea className="input-field min-h-[120px]" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </label>
          <button type="submit" className="btn-primary w-full">
            Send Message <FiSend />
          </button>
        </form>
      </article>
    </section>
  );
}
