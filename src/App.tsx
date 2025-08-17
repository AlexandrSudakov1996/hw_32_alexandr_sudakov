import './App.css';
import { useEffect, useState } from "react";
import type { Product } from "./types";
import { getAllProducts } from "./api/api.ts";
import ProductList from "./components/ProductList.tsx";
import Header from "./components/Header.tsx";
import LoginForm from "./components/Form.tsx";

const App = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            if (!token) return;
            setLoading(true);
            const data = await getAllProducts(token);
            setProducts(data);
            setLoading(false);
        };

        fetchProducts();
    }, [token]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setProducts([]);
    };

    const handleLoginSuccess = (token: string) => {
        setToken(token);
    };

    return (
        <div className="app-container">
            {token && <Header onLogout={handleLogout} />}
            {!token && <LoginForm onSuccess={handleLoginSuccess} />}
            {token && (
                loading ? <p>Download...</p> : <ProductList Products={products} />
            )}
        </div>
    );
};

export default App;