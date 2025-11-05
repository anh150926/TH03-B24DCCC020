import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";

const EditProduct: React.FC = () => {
  const { id } = useParams();
  const { products, dispatch } = useProducts();
  const nav = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="container">
        <div className="card">Không tìm thấy sản phẩm.</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: 12 }}>Chỉnh sửa: {product.ten}</h2>
      <ProductForm
        initial={product}
        onSubmit={(data) => {
          dispatch({
            type: "UPDATE_PRODUCT",
            payload: { id: product.id, ...data },
          });
          nav(`/products/${product.id}`);
        }}
        submitText="Cập nhật"
      />
    </div>
  );
};

export default EditProduct;
