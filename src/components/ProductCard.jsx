import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img src={product.image} className="card-img-top p-3 product-img" alt={product.title} />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title">{product.title.length > 60 ? product.title.slice(0, 57) + "..." : product.title}</h6>
          <p className="mt-auto mb-2 fw-bold">₹{product.price.toFixed(2)}</p>
          <div className="d-grid gap-2">
            <button className="btn btn-primary" onClick={() => onAdd(product)}>Add to Cart</button>
            <Link to={`/product/${product.id}`} className="btn btn-outline-secondary">View</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
