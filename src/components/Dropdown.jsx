export default function Dropdown({ label, id, value, onChange, options }) {
  return (
    <label className="form-field" htmlFor={id}>
      <span className="form-label">{label}</span>
      <select
        id={id}
        className="form-control"
        value={value}
        onChange={onChange}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
