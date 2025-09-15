import React from "react";

export default function CurrentOrders({ cart }) {
  return (
    <div>
      <h2>Takeaway Orders</h2>
      {cart.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>{item.name} x {item.qty}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
