import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../store/themeSlice";

function Header({ onCartClick, onHomeClick }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme);

  return (
    <header className="header">
      <h1 className="logo" onClick={onHomeClick}>NexusStore</h1>

      <div className="header-right">
        <button className="btn-theme" onClick={() => dispatch(toggleTheme())}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button className="btn-cart" onClick={onCartClick}>
          🛒 Cart
          {cart.length > 0 && <span className="badge">{cart.length}</span>}
        </button>
      </div>
    </header>
  );
}

export default Header;
