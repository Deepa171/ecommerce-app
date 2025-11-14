import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Navbar({ onSearch, onToggleTheme }) {
  const { cart } = useContext(CartContext);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(q);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light py-3 shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">DipanjaliShop</Link>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navmenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navmenu">
          <form className="d-flex ms-auto me-3" onSubmit={submit}>
            <input className="form-control me-2" value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..." />
            <button className="btn btn-outline-primary" type="submit">Search</button>
          </form>

          <ul className="navbar-nav align-items-center">
            <li className="nav-item me-3">
              <button className="btn btn-sm btn-outline-secondary" onClick={onToggleTheme}>Theme</button>
            </li>
            <li className="nav-item">
              <Link className="nav-link position-relative" to="/cart">
                Cart
                <span className="badge bg-danger ms-2">{cart.length}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
