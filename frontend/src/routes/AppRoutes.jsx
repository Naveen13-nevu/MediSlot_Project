import { Navigate, Route, Routes } from 'react-router-dom';
import { ROLES } from '../utils/constants';
import ProtectedRoute from './ProtectedRoute';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';

import LandingPage from '../pages/public/LandingPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';

import PatientDashboard from '../pages/patient/PatientDashboard';
import SearchDoctors from '../pages/patient/SearchDoctors';
import DoctorDetails from '../pages/patient/DoctorDetails';
import BookAppointment from '../pages/patient/BookAppointment';
import AppointmentHistory from '../pages/patient/AppointmentHistory';

import DoctorDashboard from '../pages/doctor/DoctorDashboard';
import ManageAvailability from '../pages/doctor/ManageAvailability';
import DoctorAppointments from '../pages/doctor/DoctorAppointments';

import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageDoctors from '../pages/admin/ManageDoctors';
import ManagePatients from '../pages/admin/ManagePatients';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute allowedRoles={[ROLES.PATIENT]}>
            <DashboardLayout role={ROLES.PATIENT} />
          </ProtectedRoute>
        }
      >
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/doctors" element={<SearchDoctors />} />
        <Route path="/patient/doctors/:id" element={<DoctorDetails />} />
        <Route path="/patient/book/:doctorId" element={<BookAppointment />} />
        <Route path="/patient/appointments" element={<AppointmentHistory />} />
      </Route>

      <Route
        element={
          <ProtectedRoute allowedRoles={[ROLES.DOCTOR]}>
            <DashboardLayout role={ROLES.DOCTOR} />
          </ProtectedRoute>
        }
      >
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/availability" element={<ManageAvailability />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
      </Route>

      <Route
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <DashboardLayout role={ROLES.ADMIN} />
          </ProtectedRoute>
        }
      >
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/doctors" element={<ManageDoctors />} />
        <Route path="/admin/patients" element={<ManagePatients />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
