import React, { useState } from "react";
import { DanhMuc } from "../types/Product";

interface Props {
  category: "" | DanhMuc;
  onCategoryChange: (c: "" | DanhMuc) => void;
  priceMin?: number | "";
  priceMax?: number | "";
  onPriceChange: (min: number | "", max: number | "") => void;
}

const categories: ("" | DanhMuc)[] = [
  "",
  "Điện tử",
  "Quần áo",
  "Đồ ăn",
  "Sách",
  "Khác",
];

const Filter: React.FC<Props> = ({
  category,
  onCategoryChange,
  priceMin = "",
  priceMax = "",
  onPriceChange,
}) => {
  const [min, setMin] = useState<number | "">(priceMin);
  const [max, setMax] = useState<number | "">(priceMax);

  const apply = () => onPriceChange(min, max);
  const clear = () => {
    setMin("");
    setMax("");
    onCategoryChange("");
    onPriceChange("", "");
  };

  return (
    <div className="card" style={{ marginBottom: 12, display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as any)}
          className="input"
        >
          {categories.map((c) => (
            <option key={c || "all"} value={c}>
              {c ? c : "Tất cả danh mục"}
            </option>
          ))}
        </select>

        <input
          type="number"
          min={0}
          value={min}
          onChange={(e) =>
            setMin(e.target.value === "" ? "" : Number(e.target.value))
          }
          placeholder="Giá min"
          className="input"
        />
        <input
          type="number"
          min={0}
          value={max}
          onChange={(e) =>
            setMax(e.target.value === "" ? "" : Number(e.target.value))
          }
          placeholder="Giá max"
          className="input"
        />
        <button className="btn primary" onClick={apply}>
          Áp dụng
        </button>
        <button className="btn" onClick={clear}>
          Xóa lọc
        </button>
      </div>
    </div>
  );
};

export default Filter;
