import { useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem } from "../store/cartSlice";
import { products } from "../data/products";

function ProductGrid() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);

  // useMemo: only re-filter when filters change
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = filters.category === "" || p.category === filters.category;
      const matchPrice = p.price <= filters.price;
      return matchCategory && matchPrice;
    });
  }, [filters]);

  // useCallback: stable reference for the dispatch handler
  const handleAdd = useCallback(
    (product) => {
      dispatch(addItem(product));
    },
    [dispatch]
  );

  if (filteredProducts.length === 0) {
    return <div className="empty">No products match your filters.</div>;
  }

  return (
    <div className="grid-container">
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.title} className="card-img" />
            <div className="card-body">
              <span className="card-category">{product.category}</span>
              <h3 className="card-title">{product.title}</h3>
              <p className="card-desc">{product.description}</p>
              <div className="card-footer">
                <span className="card-price">${product.price}</span>
                <button className="btn-add" onClick={() => handleAdd(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
