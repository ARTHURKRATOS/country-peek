function SearchBar({ query, onQueryChange }) {
  return (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Search for a country..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}

export default SearchBar;