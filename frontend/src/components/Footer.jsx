import { Link } from 'react-router-dom';
import { FiHeart, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
                <FiHeart className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold text-slate-900">
                Medi<span className="text-primary-600">Slot</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-500">
              Your trusted platform for booking healthcare appointments. Connect with verified doctors and manage your health journey seamlessly.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
              <li><Link to="/" className="hover:text-primary-600">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary-600">About</Link></li>
              <li><Link to="/contact" className="hover:text-primary-600">Contact</Link></li>
              <li><Link to="/register" className="hover:text-primary-600">Register</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li className="flex items-center gap-2"><FiMail /> support@medislot.com</li>
              <li className="flex items-center gap-2"><FiPhone /> +1 (800) 123-4567</li>
              <li className="flex items-start gap-2"><FiMapPin className="mt-0.5 shrink-0" /> 123 Health Ave, Medical District</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} MediSlot. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
