import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DataTable from '../../components/DataTable';
import doctorService from '../../services/doctorService';

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await doctorService.getAll();
      setDoctors(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this doctor?')) return;
    try {
      toast.error('Delete is not supported by the API yet');
      load();
    } catch {
      toast.error('Could not remove doctor');
    }
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'specialization', label: 'Specialization' },
    { key: 'hospital', label: 'Hospital' },
    { key: 'experience', label: 'Experience' },
    {
      key: 'fee',
      label: 'Fee',
      render: (row) => `$${row.consultationFee ?? row.consultation_fee ?? 0}`,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <button type="button" onClick={() => handleDelete(row.id)} className="text-sm text-red-600 hover:underline">
          Delete
        </button>
      ),
    },
  ];

  return (
    <>
      <header>
        <h1 className="page-title">Manage Doctors</h1>
        <p className="page-subtitle">View and manage doctor profiles</p>
      </header>
      <section className="mt-8">
        <DataTable columns={columns} data={doctors} loading={loading} emptyMessage="No doctors registered" />
      </section>
    </>
  );
}
