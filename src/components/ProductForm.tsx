import React, { useEffect, useState } from "react";
import { DanhMuc, Product } from "../types/Product";

interface Props {
  initial?: Partial<Product>;
  onSubmit: (data: Omit<Product, "id">) => void;
  submitText?: string;
}

const categories: DanhMuc[] = ["Điện tử", "Quần áo", "Đồ ăn", "Sách", "Khác"];

type Errors = Partial<Record<keyof Omit<Product, "id">, string>>;

const ProductForm: React.FC<Props> = ({
  initial = {},
  onSubmit,
  submitText = "Lưu",
}) => {
  const [ten, setTen] = useState(initial.ten ?? "");
  const [danhMuc, setDanhMuc] = useState<DanhMuc | "">(
    (initial.danhMuc as DanhMuc) ?? ""
  );
  const [gia, setGia] = useState<number | "">(initial.gia ?? "");
  const [soLuong, setSoLuong] = useState<number | "">(initial.soLuong ?? "");
  const [moTa, setMoTa] = useState(initial.moTa ?? "");
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    setErrors({});
  }, [ten, danhMuc, gia, soLuong, moTa]);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!ten || ten.trim().length < 3) e.ten = "Tên tối thiểu 3 ký tự";
    if (danhMuc === "") e.danhMuc = "Phải chọn danh mục";
    if (gia === "" || Number(gia) <= 0) e.gia = "Giá phải là số dương";
    if (
      soLuong === "" ||
      !Number.isInteger(Number(soLuong)) ||
      Number(soLuong) <= 0
    )
      e.soLuong = "Số lượng phải là số nguyên dương";
    if (!moTa || moTa.trim().length < 1) e.moTa = "Mô tả bắt buộc";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      ten: ten.trim(),
      danhMuc: danhMuc as DanhMuc,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
      hinhAnh: initial.hinhAnh ?? "",
    });
  };

  return (
    <form
      className="card"
      onSubmit={handleSubmit}
      style={{ display: "grid", gap: 12 }}
    >
      <div className="form-group">
        <label>Tên sản phẩm</label>
        <input
          className="input"
          value={ten}
          onChange={(e) => setTen(e.target.value)}
        />
        {errors.ten && <small className="error">{errors.ten}</small>}
      </div>

      <div className="form-group">
        <label>Danh mục</label>
        <select
          className="input"
          value={danhMuc}
          onChange={(e) => setDanhMuc(e.target.value as DanhMuc)}
        >
          <option value="">-- Chọn danh mục --</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.danhMuc && <small className="error">{errors.danhMuc}</small>}
      </div>

      <div className="form-group">
        <label>Giá (đ)</label>
        <input
          className="input"
          type="number"
          min={0}
          value={gia}
          onChange={(e) =>
            setGia(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        {errors.gia && <small className="error">{errors.gia}</small>}
      </div>

      <div className="form-group">
        <label>Số lượng</label>
        <input
          className="input"
          type="number"
          min={1}
          step={1}
          value={soLuong}
          onChange={(e) =>
            setSoLuong(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        {errors.soLuong && <small className="error">{errors.soLuong}</small>}
      </div>

      <div className="form-group">
        <label>Mô tả</label>
        <textarea
          className="input"
          rows={4}
          value={moTa}
          onChange={(e) => setMoTa(e.target.value)}
        />
        {errors.moTa && <small className="error">{errors.moTa}</small>}
      </div>

      <button className="btn primary" type="submit">
        {submitText}
      </button>
    </form>
  );
};

export default ProductForm;
