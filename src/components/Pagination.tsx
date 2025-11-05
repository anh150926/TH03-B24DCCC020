import React from "react";

interface Props {
  currentPage: number;
  totalItems: number;
  pageSize?: number;
  onChange: (page: number) => void;
}

const Pagination: React.FC<Props> = ({
  currentPage,
  totalItems,
  pageSize = 6,
  onChange,
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div
      className="card"
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        Tổng: <b>{totalItems}</b> sản phẩm — Trang <b>{currentPage}</b>/
        <b>{totalPages}</b>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button
          className="btn"
          disabled={currentPage === 1}
          onClick={() => onChange(currentPage - 1)}
        >
          Previous
        </button>
        {pages.map((p) => (
          <button
            key={p}
            className={`btn ${p === currentPage ? "active" : ""}`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ))}
        <button
          className="btn"
          disabled={currentPage === totalPages}
          onClick={() => onChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
