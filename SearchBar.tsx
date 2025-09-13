import React from "react";

interface SearchBarProps {
  searchTerm: string;
  onChange: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search dishes..."
      value={searchTerm}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: "10px", width: "100%", marginBottom: "20px", borderRadius: "5px", border: "1px solid #ccc" }}
    />
  );
};

export default SearchBar;
