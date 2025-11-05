import React, { useMemo, useState } from "react";
import { useProducts } from "../context/ProductContext";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import { Link } from "react-router-dom";
import { DanhMuc } from "../types/Product";

const PAGE_SIZE = 8;

const Home: React.FC = () => {
  const { products } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"" | DanhMuc>("");
  const [min, setMin] = useState<number | "">("");
  const [max, setMax] = useState<number | "">("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = products;

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter((p) => p.ten.toLowerCase().includes(q));
    }

    if (category) {
      result = result.filter((p) => p.danhMuc === category);
    }

    if (min !== "") result = result.filter((p) => p.gia >= Number(min));
    if (max !== "") result = result.filter((p) => p.gia <= Number(max));

    return result;
  }, [products, query, category, min, max]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  const onSearch = (q: string) => {
    setQuery(q);
    setPage(1);
  };
  const onCategoryChange = (c: "" | DanhMuc) => {
    setCategory(c);
    setPage(1);
  };
  const onPriceChange = (mi: number | "", ma: number | "") => {
    setMin(mi);
    setMax(ma);
    setPage(1);
  };

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <h2>Danh sách sản phẩm</h2>
        <Link className="btn primary" to="/add">
          + Thêm sản phẩm
        </Link>
      </div>

      <SearchBar query={query} onChange={onSearch} />
      <Filter
        category={category}
        onCategoryChange={onCategoryChange}
        priceMin={min}
        priceMax={max}
        onPriceChange={onPriceChange}
      />

      <ProductList products={pageItems} />
      <div style={{ height: 12 }} />
      <Pagination
        currentPage={currentPage}
        totalItems={total}
        pageSize={PAGE_SIZE}
        onChange={setPage}
      />
    </div>
  );
};

export default Home;
