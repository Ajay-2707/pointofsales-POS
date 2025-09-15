import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import ItemGrid from "../components/itemGrid";
import OrderSummary from "../components/orderSummary";
import CustomerForm from "../components/CustomerForm"; // new for Delivery
import Tables from "../components/Tables"; // new for Dine-In
import CurrentOrders from "../components/CurrentOrders"; // new for Takeaway
import "../styles/Home.css";
import TakeAway from "./TakeAway";

const itemsByCategory = {
  "Legendary Favourites": [
    " Chole Kulcha",
    " Matar Kulcha",
    "Aloo Tikki [1 Piece]",
    "Bhalla Papdi",
  ],
  "Indian Sweets (Mithai)": [
    "Dhokla (1Kg)",
    "Khandavi Dhokla",
    "Khasta Kachori",
    "Raj Kachori",
  ],
  Snacks: [
    "Paneer Bread Pakoda",
    "Paneer Pakoda",
    "Samosa [1 Piece]",
    "Vada Pav",
  ],
  Chaats: ["Gol Gappe [5 Pieces]", "Papdi Chaat", "Onion Kachori [1 Piece]"],
};

function Home() {
  const [selectedCategory, setSelectedCategory] = useState(
    "Legendary Favourites"
  );
  const [orderType, setOrderType] = useState("DineIn");
  const [cart, setCart] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);

  const updateQty = (itemName, newQty) => {
    if (newQty < 1) return;
    const updatedCart = cart.map((item) =>
      item.name === itemName ? { ...item, qty: newQty } : item
    );
    setCart(updatedCart);
  };

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.name === item);
      if (existing) {
        return prevCart.map((c) =>
          c.name === item ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prevCart, { name: item, qty: 1, price: 50 }];
    });
  };

  return (
    <div className="main-container">
      <nav className="navbar-2">
        <div className="navbar-left-2">
          <div className="text-input">
            {"SynoPOS BILLING FOR SMOOTH BILLING OPERATIONS"}
          </div>
        </div>

        <div className="navbar-right-2">
          <div
            className={`delivery-btn ${
              orderType === "Delivery" ? "active" : ""
            }`}
            onClick={() => setOrderType("Delivery")}
          >
            Delivery
          </div>
          <div
            className={`Takeaway-btn ${
              orderType === "Takeaway" ? "active" : ""
            }`}
            onClick={() => setOrderType("Takeaway")}
          >
            Take Away
          </div>
          <div
            className={`DineIn-btn ${orderType === "DineIn" ? "active" : ""}`}
            onClick={() => setOrderType("DineIn")}
          >
            Dine-In
          </div>
        </div>
      </nav>

      <div className="pos-container">
        <OrderSummary cart={cart} updateQty={updateQty} orderType={orderType} />

        {/* Render component based on tab */}
        {orderType === "Delivery" && <CustomerForm addToCart={addToCart} />}
        {orderType === "Takeaway" && (
          <TakeAway
            itemsByCategory={itemsByCategory}
            addToCart={addToCart}
            selectedCategory={selectedCategory}
          />
        )}
        {orderType === "DineIn" && (
          <>
            {!selectedTable ? (
              // Show tables first
              <Tables onTableSelect={(table) => setSelectedTable(table)} />
            ) : (
              // Once a table is selected, replace with ItemGrid
              <div>
                <h3 style={{ textAlign: "center", marginBottom: "16px" }}>
                  Order for <strong>{selectedTable}</strong>
                </h3>
                {/* <button
                  style={{
                    marginTop: "16px",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    cursor: "pointer",
                  }}
                  onClick={() => setSelectedTable(null)}
                >
                  ⬅ Choose Another Table
                </button> */}
                <ItemGrid
                  items={itemsByCategory[selectedCategory]}
                  addToCart={addToCart}
                />
                {/* Optional: Add a back button to choose another table */}
              </div>
            )}
          </>
        )}

        {/* <ItemGrid
        items={itemsByCategory[selectedCategory]}
        addToCart={addToCart} 
      /> */}

        <Sidebar
          categories={Object.keys(itemsByCategory)}
          onSelectCategory={setSelectedCategory}
        />
      </div>
    </div>
  );
}

export default Home;
