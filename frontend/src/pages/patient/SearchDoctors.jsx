import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DoctorCard from '../../components/DoctorCard';
import SearchFilters from '../../components/SearchFilters';
import LoadingSpinner from '../../components/LoadingSpinner';
import doctorService from '../../services/doctorService';
import { getErrorMessage } from '../../services/api';

export default function SearchDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [allDoctors, setAllDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ query: '', specialization: '' });

  const applyFilters = (list, f) => {
    let result = list;
    if (f.specialization) {
      result = result.filter((d) => d.specialization?.toLowerCase() === f.specialization.toLowerCase());
    }
    if (f.query?.trim()) {
      const q = f.query.trim().toLowerCase();
      result = result.filter(
        (d) =>
          d.specialization?.toLowerCase().includes(q) ||
          d.hospital?.toLowerCase().includes(q)
      );
    }
    return result;
  };

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const { data } = await doctorService.getAll();
      const list = Array.isArray(data) ? data : [];
      setAllDoctors(list);
      setDoctors(applyFilters(list, filters));
    } catch (err) {
      toast.error(getErrorMessage(err));
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSearch = () => {
    setDoctors(applyFilters(allDoctors, filters));
  };

  return (
    <>
      <header>
        <h1 className="page-title">Find Doctors</h1>
        <p className="page-subtitle">Search by specialty or hospital</p>
      </header>
      <SearchFilters filters={filters} onChange={setFilters} onSearch={handleSearch} />
      {loading ? (
        <p className="flex justify-center py-16"><LoadingSpinner size="lg" /></p>
      ) : doctors.length === 0 ? (
        <p className="card mt-8 text-center text-slate-500">No doctors found. Try different filters.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <li key={d.id}><DoctorCard doctor={d} /></li>
          ))}
        </ul>
      )}
    </>
  );
}
