import { useDispatch, useSelector } from "react-redux";
import { setCategory, setPrice } from "../store/filterSlice";

const categories = ["Electronics", "Furniture", "Wearables", "Home", "Outdoors", "Accessories"];

function Sidebar() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);

  return (
    <aside className="sidebar">
      <h3>Filters</h3>

      <div className="filter-block">
        <label><strong>Category</strong></label>
        <ul>
          <li
            className={filters.category === "" ? "active" : ""}
            onClick={() => dispatch(setCategory(""))}
          >
            All
          </li>
          {categories.map((cat) => (
            <li
              key={cat}
              className={filters.category === cat ? "active" : ""}
              onClick={() => dispatch(setCategory(cat))}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-block">
        <label><strong>Max Price: ${filters.price}</strong></label>
        <input
          type="range"
          min="0"
          max="1000"
          step="50"
          value={filters.price}
          onChange={(e) => dispatch(setPrice(Number(e.target.value)))}
        />
      </div>
    </aside>
  );
}

export default Sidebar;
