import React from "react";
import { Product } from "../types/Product";
import { useProducts } from "../context/ProductContext";
import { useNavigate, Link } from "react-router-dom";

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc muốn xóa "${product.ten}"?`)) {
      dispatch({ type: "DELETE_PRODUCT", payload: product.id });
    }
  };

  return (
    <div className="card">
      <img src={product.hinhAnh} alt={product.ten} className="product-image" />
      <h3>{product.ten}</h3>
      <div>
        Danh mục: <b>{product.danhMuc}</b>
      </div>
      <div>
        Giá: <b>{product.gia.toLocaleString()} đ</b>
      </div>
      <div>
        Số lượng: <b>{product.soLuong}</b>
      </div>
      <p>{product.moTa}</p>

      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Link className="btn btn-detail" to={`/products/${product.id}`}>
          Chi tiết
        </Link>
        <button
          className="btn btn-edit"
          onClick={() => navigate(`/edit/${product.id}`)}
        >
          Sửa
        </button>
        <button className="btn btn-delete" onClick={handleDelete}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
