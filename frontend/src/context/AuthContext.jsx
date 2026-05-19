import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import authService from '../services/authService';
import patientService from '../services/patientService';
import doctorService from '../services/doctorService';
import { getErrorMessage } from '../services/api';
import { ROLES } from '../utils/constants';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);

function mapAuthUser(data) {
  return {
    id: data.userId,
    userId: data.userId,
    name: data.name,
    email: data.email,
    role: typeof data.role === 'string' ? data.role : data.role?.name ?? data.role,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.getUser());
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user && !!storage.getToken();

  const loadProfile = useCallback(async (authUser) => {
    if (!authUser) {
      setProfile(null);
      return;
    }
    try {
      if (authUser.role === ROLES.PATIENT) {
        const { data } = await patientService.getMe();
        setProfile(data);
      } else if (authUser.role === ROLES.DOCTOR) {
        const { data: doctors } = await doctorService.getAll();
        const list = Array.isArray(doctors) ? doctors : [];
        const match = list.find((d) => d.userId === authUser.userId);
        setProfile(match || null);
      } else {
        setProfile(null);
      }
    } catch {
      setProfile(null);
    }
  }, []);

  const ensurePatientProfile = async (formData) => {
    try {
      await patientService.getMe();
    } catch {
      await patientService.create({
        age: parseInt(formData.age, 10) || 18,
        gender: formData.gender || 'Other',
        phone: formData.phone || '0000000000',
      });
    }
  };

  const ensureDoctorProfile = async (formData) => {
    const { data: doctors } = await doctorService.getAll();
    const list = Array.isArray(doctors) ? doctors : [];
    if (list.some((d) => d.userId === storage.getUser()?.userId)) return;

    await doctorService.create({
      specialization: formData.specialization || 'General Medicine',
      experience: parseInt(formData.experience, 10) || 0,
      hospital: formData.hospital || 'General Hospital',
      availability: formData.availability || 'Mon-Fri 9:00-17:00',
      consultationFee: parseFloat(formData.consultationFee) || 100,
    });
  };

  useEffect(() => {
    const init = async () => {
      const stored = storage.getUser();
      if (stored && storage.getToken()) {
        setUser(stored);
        await loadProfile(stored);
      }
      setLoading(false);
    };
    init();
  }, [loadProfile]);

  const login = async (email, password) => {
    const { data } = await authService.login({ email, password });
    storage.setToken(data.token);
    const authUser = mapAuthUser(data);
    storage.setUser(authUser);
    setUser(authUser);
    await loadProfile(authUser);
    toast.success(`Welcome back, ${data.name}!`);
    return authUser;
  };

  const register = async (formData) => {
    const { data } = await authService.register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
    });
    storage.setToken(data.token);
    const authUser = mapAuthUser(data);
    storage.setUser(authUser);
    setUser(authUser);

    try {
      if (formData.role === ROLES.PATIENT) {
        await ensurePatientProfile(formData);
      } else if (formData.role === ROLES.DOCTOR) {
        await ensureDoctorProfile(formData);
      }
    } catch (err) {
      toast.error(getErrorMessage(err));
    }

    await loadProfile(authUser);
    toast.success('Account created successfully!');
    return authUser;
  };

  const logout = () => {
    storage.clearAuth();
    setUser(null);
    setProfile(null);
    toast.success('Logged out successfully');
  };

  const getDashboardPath = (role) => {
    switch (role) {
      case ROLES.ADMIN:
        return '/admin/dashboard';
      case ROLES.DOCTOR:
        return '/doctor/dashboard';
      case ROLES.PATIENT:
      default:
        return '/patient/dashboard';
    }
  };

  const value = useMemo(
    () => ({
      user,
      profile,
      loading,
      isAuthenticated,
      login,
      register,
      logout,
      loadProfile,
      getDashboardPath,
    }),
    [user, profile, loading, isAuthenticated, loadProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
