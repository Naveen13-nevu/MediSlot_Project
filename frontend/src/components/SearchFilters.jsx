import { SPECIALIZATIONS } from '../utils/constants';

export default function SearchFilters({ filters, onChange, onSearch }) {
  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch?.();
      }}
      className="card flex flex-col gap-4 md:flex-row md:items-end"
    >
      <div className="flex-1">
        <label className="mb-1 block text-sm font-medium text-slate-700">Search</label>
        <input
          type="text"
          name="query"
          value={filters.query || ''}
          onChange={handleChange}
          placeholder="Doctor name or hospital..."
          className="input-field"
        />
      </div>
      <div className="w-full md:w-48">
        <label className="mb-1 block text-sm font-medium text-slate-700">Specialization</label>
        <select name="specialization" value={filters.specialization || ''} onChange={handleChange} className="input-field">
          <option value="">All</option>
          {SPECIALIZATIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn-primary md:shrink-0">
        Search
      </button>
    </form>
  );
}
