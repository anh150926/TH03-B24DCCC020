import React from "react";
import { useParams, Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="container">
        <div className="card">Không tìm thấy sản phẩm.</div>
        <Link className="btn" to="/">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ marginBottom: 8 }}>{product.ten}</h2>
        <div>
          Danh mục: <b>{product.danhMuc}</b>
        </div>
        <div>
          Giá: <b>{product.gia.toLocaleString()} đ</b>
        </div>
        <div>
          Số lượng: <b>{product.soLuong}</b>
        </div>
        <p style={{ marginTop: 8 }}>{product.moTa}</p>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <Link className="btn" to={`/edit/${product.id}`}>
          Sửa
        </Link>
        <Link className="btn" to="/">
          Về trang chủ
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
