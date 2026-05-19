import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden lg:block">
        <Sidebar role={role} />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="presentation">
          <div
            className="absolute inset-0 bg-slate-900/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-50 h-full w-64 bg-white shadow-xl">
            <Sidebar role={role} />
            <button
              type="button"
              className="absolute right-2 top-4 rounded-lg bg-white p-2 shadow"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
            >
              <FiX className="h-5 w-5" />
            </button>
          </aside>
        </div>
      )}

      <div className="flex flex-1 flex-col">
        <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <button type="button" onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Open menu">
            <FiMenu className="h-6 w-6" />
          </button>
          <span className="font-semibold text-slate-900">MediSlot</span>
        </header>
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
