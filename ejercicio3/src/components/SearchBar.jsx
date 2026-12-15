export function SearchBar({ value, onChange }) {
  return (
    <input
      className="search"
      type="search"
      placeholder="Buscar por nombre..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
