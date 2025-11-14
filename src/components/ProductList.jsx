import React, { useEffect, useState, useContext } from "react";
import { api } from "../utils/api";
import ProductCard from "./ProductCard";
import { CartContext } from "../context/CartContext";

export default function ProductList({ searchQuery }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    setLoading(true);
    Promise.all([api.get("/products"), api.get("/products/categories")])
      .then(([prodRes, catRes]) => {
        setProducts(prodRes.data);
        setCategories(["all", ...catRes.data]);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products
    .filter(p => filter === "all" ? true : p.category === filter)
    .filter(p => !searchQuery ? true : p.title.toLowerCase().includes(searchQuery.toLowerCase()));

  if (loading) return <div className="text-center my-5">Loading...</div>;

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between mb-3">
        <div>
          <select className="form-select" value={filter} onChange={e => setFilter(e.target.value)}>
            {categories.map(c => <option value={c} key={c}>{c}</option>)}
          </select>
        </div>
        <div className="align-self-center">
          <strong>{filtered.length}</strong> products
        </div>
      </div>

      <div className="row">
        {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
      </div>
    </div>
  );
}
