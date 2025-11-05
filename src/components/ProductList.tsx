import React from "react";
import { Product } from "../types/Product";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
}

const ProductList: React.FC<Props> = ({ products }) => {
  if (!products.length) {
    return <div className="card">Không có sản phẩm nào phù hợp.</div>;
  }
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductList;
