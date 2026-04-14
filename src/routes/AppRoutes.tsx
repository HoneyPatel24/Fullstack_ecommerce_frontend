import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import RoleBasedDashboard from "../components/RoleBasedDashboard";
import Products from "../pages/Products";
import AdminProducts from "../pages/dashboards/AdminProducts";
import AddProduct from "../pages/dashboards/AddProduct";
import ProductDetails from "../pages/ProductDetails";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<RoleBasedDashboard />} />
                <Route path="/admin/products" element={<AdminProducts />} />
                <Route path="/admin/products/add" element={<AddProduct />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetails />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;