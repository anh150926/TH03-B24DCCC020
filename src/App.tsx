import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { ProductProvider } from "./context/ProductContext";

const App: React.FC = () => {
  return (
    <ProductProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ProductProvider>
  );
};

export default App;
