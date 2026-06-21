import { useState } from "react";
import { useSelector } from "react-redux";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import CartPage from "./components/CartPage";

function App() {
  const theme = useSelector((state) => state.theme);
  const [page, setPage] = useState("home"); // "home" or "cart"

  return (
    <div className={`app ${theme}`}>
      <Header onCartClick={() => setPage("cart")} onHomeClick={() => setPage("home")} />

      {page === "home" ? (
        <div className="layout">
          <Sidebar />
          <ProductGrid />
        </div>
      ) : (
        <CartPage onBack={() => setPage("home")} />
      )}
    </div>
  );
}

export default App;
