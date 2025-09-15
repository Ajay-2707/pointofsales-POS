import React from "react";
import "../styles/itemGrid.css"

function ItemGrid({ items, addToCart }) {
  return (
    <main className="item-grid">
      <div className="grid-header">
        {/* <div>{""}</div> */}
        <input type="text" placeholder="Search Item" className="search-box" />
        {/* <button className="new-order">New Order</button> */}
      </div>
      <div className="summary-items">
        {items.map((item, i) => (
          <div key={i} className="item-card" onClick={() => addToCart(item)}>
            {item}
          </div>
        ))}
      </div>
    </main>
  );
}

export default ItemGrid;
