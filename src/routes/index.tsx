import { Route, Routes } from "react-router-dom";
import { Layout } from "../components/Layout";
import { Home } from "../pages/Home";
import { Sobre } from "../pages/Sobre";
import { ProductDetails } from "../pages/ProductDetails";
import { LoginPage } from "../pages/LoginPage";
import { ProtectedRoute } from "../components/Auth/ProtectedRoute";
import CheckoutPage from "../pages/CheckoutPage";
import CartPage from "../pages/CartPage";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Inicio Menu Links */}
        <Route index element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/carrinho" element={<CartPage />} />

        <Route
          path="/checkout"
          element={<ProtectedRoute element={<CheckoutPage />} />}
        />
      </Route>
    </Routes>
  );
};

export { Router };
