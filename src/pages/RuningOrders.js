import React, { useState } from "react";
import SidebarDash from "../components/SidebarDash";
import "../styles/RunningOrders.css";

export default function RunningOrders() {
  const [activeTab, setActiveTab] = useState("Running Orders");

  const [orders] = useState({
    totalOrders: 14,
    totalAmount: 5337,
    dineIn: { orders: 0, amount: 0 },
    pickUp: { orders: 0, amount: 0 },
    delivery: { orders: 14, amount: 5337 },
    notReady: { orders: 3, amount: 1004 },
    notPicked: { orders: 4, amount: 1719 },
    notDelivered: { orders: 7, amount: 2614 },
  });

  return (
    <div className="runningorders-container">
      <SidebarDash />
      <div className="running-orders">

        {/* Tabs */}
        <div className="tabs">
          {["Running Orders", "Running Tables"].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Header */}
        <div className="header">
          <div className="summary-bar">
            <span>Orders {orders.totalOrders}</span>
            <span>₹ {orders.totalAmount.toLocaleString()}</span>
          </div>
          <button className="refresh-btn">⟳ Refresh</button>
        </div>

        {activeTab === "Running Orders" && (
          <>
            {/* Order type summary */}
            <div className="card-grid">
              <div className="card">
                <h2>Dine In</h2>
                <p>Orders / KOTS</p>
                <p>{orders.dineIn.orders}</p>
                <p className="amount">₹ {orders.dineIn.amount.toFixed(2)}</p>
              </div>

              <div className="card">
                <h2>Pick Up</h2>
                <p>Orders / KOTS</p>
                <p>{orders.pickUp.orders}</p>
                <p className="amount">₹ {orders.pickUp.amount.toFixed(2)}</p>
              </div>

              <div className="card">
                <h2>Delivery</h2>
                <p>Orders / KOTS</p>
                <p>{orders.delivery.orders}</p>
                <p className="amount">₹ {orders.delivery.amount.toFixed(2)}</p>
              </div>
            </div>

            {/* Status summary */}
            <div className="card-grid">
              <div className="card">
                <h2>Order yet to be marked ready</h2>
                <p>Orders {orders.notReady.orders}</p>
                <p>Estimated Total Amount</p>
                <p className="amount">₹ {orders.notReady.amount.toFixed(2)}</p>
              </div>

              <div className="card">
                <h2>Order yet to be picked up</h2>
                <p>Orders {orders.notPicked.orders}</p>
                <p>Estimated Total Amount</p>
                <p className="amount">₹ {orders.notPicked.amount.toFixed(2)}</p>
              </div>

              <div className="card">
                <h2>Order yet to be delivered</h2>
                <p>Orders {orders.notDelivered.orders}</p>
                <p>Estimated Total Amount</p>
                <p className="amount">₹ {orders.notDelivered.amount.toFixed(2)}</p>
              </div>
            </div>
          </>
        )}

        {activeTab === "Running Tables" && (
          <div className="empty-state">Running Tables view here…</div>
        )}
      </div>
    </div>
  );
}
