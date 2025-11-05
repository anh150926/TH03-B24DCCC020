import React from "react";

interface Props {
  query: string;
  onChange: (v: string) => void;
}

const SearchBar: React.FC<Props> = ({ query, onChange }) => {
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <input
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tìm kiếm theo tên sản phẩm..."
        aria-label="search-products"
        className="input"
      />
    </div>
  );
};

export default SearchBar;
