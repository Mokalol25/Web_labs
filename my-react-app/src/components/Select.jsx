export default function Select({ value, onChange, options, defaultLabel }) {
  return (
    <select 
      className="custom-select" 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="all">{defaultLabel}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}