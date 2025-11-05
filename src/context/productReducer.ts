import { Product } from "../types/Product";
import { ProductAction } from "./productActions";

export interface ProductState {
  products: Product[];
}

export function productReducer(
  state: ProductState,
  action: ProductAction
): ProductState {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { products: [action.payload, ...state.products] };
    case "UPDATE_PRODUCT":
      return {
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE_PRODUCT":
      return {
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
}
