import React, { useState } from "react";
import SidebarDash from "../components/SidebarDash";
import "../styles/OnlineOrders.css";

export default function OnlineOrders() {
  const [platform, setPlatform] = useState("All");

  const platforms = [
    { name: "All" },
    { name: "Zomato" },
    { name: "Swiggy" },
    { name: "Uengage" },
    { name: "Dotpe" },
    { name: "GrowthFalcons" },
    { name: "Tipplr" },
    { name: "Uengage (ONDC)" },
  ];

  const orders = [
    {
      orderNo: "2165653976301635",
      payment: "Online Paid",
      outlet: "Kali Ghata (Sec-7, Dwarka) [95370]",
      orderFrom: "Swiggy",
      type: "Delivery",
      customer: "Puneet",
      rider: "Inderjeet Kumar 9354907062",
      otp: "2190",
      dateDetails: {
        created: "11-09-2025 18:33:18",
        received: "11-09-2025 18:33:18",
        accepted: "11-09-2025 18:33:18",
        updated: "11-09-2025 18:33:18",
      },
      total: 260.67,
      status: "Preparing",
    },
    {
      orderNo: "216582582481644",
      payment: "Online Paid",
      outlet: "Kali Ghata (Sec-7, Dwarka) [95370]",
      orderFrom: "Swiggy",
      type: "Delivery",
      customer: "Jayalakshmi",
      rider: "Rider Not Assigned",
      otp: "2040",
      dateDetails: {
        created: "11-09-2025 18:31:36",
        received: "11-09-2025 18:31:36",
        accepted: "11-09-2025 18:31:36",
        updated: "11-09-2025 18:36:26",
      },
      total: 342.56,
      status: "Ready",
    },
  ];

  return (
    <div className="onlineorders-container">
      <SidebarDash />
      <div className="onlineorders">
        {/* Header */}
        <h2>Online Orders Activity</h2>

        {/* Platform Tabs */}
        <div className="platform-tabs">
          {platforms.map((p) => (
            <button
              key={p.name}
              className={platform === p.name ? "active" : ""}
              onClick={() => setPlatform(p.name)}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="filters-bar">
          <select>
            <option>Select Restaurant</option>
            <option>Kali Ghata (Sec-7, Dwarka)</option>
          </select>
          <select>
            <option>Last 2 days records</option>
            <option>Last 5 days records</option>
          </select>
          <select>
            <option>Status: All</option>
            <option>Preparing</option>
            <option>Food Ready</option>
            <option>Dispatched</option>
          </select>
          <input type="text" placeholder="Order No." />
          <button className="apply-btn">Apply</button>
          <button className="showall-btn">Show All</button>
        </div>

        {/* Orders Table */}
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order No.</th>
              <th>Outlet Name</th>
              <th>Order Type</th>
              <th>Customer Details</th>
              <th>OTP</th>
              <th>Date Time</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, idx) => (
              <tr key={idx}>
                <td>
                  <div className="cell-main">{o.orderNo}</div>
                  <div className="cell-sub">({o.payment})</div>
                </td>
                <td>
                  <div className="cell-main">{o.outlet}</div>
                  <div className="cell-sub">Order From: {o.orderFrom}</div>
                </td>
                <td>{o.type}</td>
                <td>
                  <div className="cell-main">{o.customer}</div>
                  <div className="cell-sub">{o.rider}</div>
                </td>
                <td>{o.otp}</td>
                <td>
                  <div className="cell-sub">Created: {o.dateDetails.created}</div>
                  <div className="cell-sub">Received: {o.dateDetails.received}</div>
                  <div className="cell-sub">Accepted: {o.dateDetails.accepted}</div>
                  <div className="cell-sub">Updated: {o.dateDetails.updated}</div>
                </td>
                <td>₹ {o.total.toFixed(2)}</td>
                <td>
                  <span
                    className={`status ${o.status.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {o.status}
                  </span>
                </td>
                <td>...</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
