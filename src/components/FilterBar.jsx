export default function FilterBar({ types, semesters, filters, onChange, onReset }) {
  return (
    <div className="filter-bar">
      <label>
        <span>Cari</span>
        <input
          type="search"
          value={filters.keyword}
          onChange={(event) => onChange('keyword', event.target.value)}
          placeholder="Judul, peran, organisasi..."
        />
      </label>
      <label>
        <span>Jenis</span>
        <select value={filters.type} onChange={(event) => onChange('type', event.target.value)}>
          <option value="all">Semua jenis</option>
          {types.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
      </label>
      <label>
        <span>Semester</span>
        <select value={filters.semester} onChange={(event) => onChange('semester', event.target.value)}>
          <option value="all">Semua semester</option>
          {semesters.map((semester) => <option key={semester} value={semester}>Semester {semester}</option>)}
        </select>
      </label>
      <button className="reset-button" type="button" onClick={onReset}>Reset</button>
    </div>
  )
}
