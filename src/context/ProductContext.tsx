import React, { createContext, useContext, useMemo, useReducer } from "react";
import { Product } from "../types/Product";
import { ProductAction } from "./productActions";
import { productReducer, ProductState } from "./productReducer";
import { initialProducts } from "../data/initialProducts";

interface ProductContextValue {
  products: Product[];
  dispatch: React.Dispatch<ProductAction>;
  nextId: () => number;
}


const ProductContext = createContext<ProductContextValue | undefined>(
  undefined
);

export const ProductProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(productReducer, {
    products: initialProducts,
  });

  const nextId = () =>
    state.products.length
      ? Math.max(...state.products.map((p) => p.id)) + 1
      : 1;

  const value = useMemo(() => ({ ...state, dispatch, nextId }), [state]);

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
};
