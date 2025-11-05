import React from "react";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";

const AddProduct: React.FC = () => {
  const { dispatch, nextId } = useProducts();
  const nav = useNavigate();

  return (
    <div className="container">
      <h2 style={{ marginBottom: 12 }}>Thêm sản phẩm</h2>
      <ProductForm
        onSubmit={(data) => {
          dispatch({ type: "ADD_PRODUCT", payload: { id: nextId(), ...data } });
          nav("/");
        }}
        submitText="Thêm"
      />
    </div>
  );
};

export default AddProduct;
