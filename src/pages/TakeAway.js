import React from "react";
import ItemGrid from "../components/itemGrid";

export default function Takeaway({ itemsByCategory , addToCart ,selectedCategory }) {
  return (
    <div>
      <h2 className="table-header">Take Away</h2>
      <ItemGrid
        items={itemsByCategory[selectedCategory]}
        addToCart={addToCart} 
      />
    </div>
  );
}
