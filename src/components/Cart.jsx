import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useContext(CartContext);

  if (cart.length === 0) return <div className="container my-5">Your cart is empty.</div>;

  return (
    <div className="container my-5">
      <h4>Your Cart</h4>
      <div className="list-group mb-3">
        {cart.map(item => (
          <div key={item.id} className="list-group-item d-flex align-items-center">
            <img src={item.image} alt={item.title} style={{width:70, height:70, objectFit:"contain"}}/>
            <div className="ms-3 me-auto">
              <div>{item.title}</div>
              <small className="text-muted">₹{item.price.toFixed(2)}</small>
            </div>
            <div className="d-flex align-items-center">
              <input type="number" min="1" value={item.qty} onChange={(e)=> updateQty(item.id, Number(e.target.value))} style={{width:60}} className="form-control form-control-sm me-2" />
              <button className="btn btn-sm btn-danger" onClick={()=> removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-center">
        <div>
          <button className="btn btn-outline-danger me-2" onClick={clearCart}>Clear Cart</button>
          <button className="btn btn-success" onClick={() => alert("Checkout simulated — implement payments for production")}>Proceed to Checkout</button>
        </div>
        <h5>Total: ₹{total.toFixed(2)}</h5>
      </div>
    </div>
  );
}
