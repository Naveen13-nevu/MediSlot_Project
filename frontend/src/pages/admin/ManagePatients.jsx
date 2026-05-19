import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DataTable from '../../components/DataTable';
import patientService from '../../services/patientService';

export default function ManagePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await patientService.getAll();
      setPatients(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this patient?')) return;
    try {
      toast.error('Delete is not supported by the API yet');
      load();
    } catch {
      toast.error('Could not remove patient');
    }
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'userId', label: 'User ID', render: (row) => row.userId ?? row.user_id },
    { key: 'age', label: 'Age' },
    { key: 'gender', label: 'Gender' },
    { key: 'phone', label: 'Phone' },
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
        <h1 className="page-title">Manage Patients</h1>
        <p className="page-subtitle">View and manage patient records</p>
      </header>
      <section className="mt-8">
        <DataTable columns={columns} data={patients} loading={loading} emptyMessage="No patients registered" />
      </section>
    </>
  );
}
