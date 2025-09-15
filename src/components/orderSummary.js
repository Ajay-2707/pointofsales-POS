import React from "react";
import "../styles/Ordersummary.css";
import { FaBell, FaUser, FaMoneyBillWave, FaCreditCard,FaMobileAlt ,FaWallet} from "react-icons/fa";

function OrderSummary({ cart, updateQty , orderType }) {
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="order-summary">
      <div className="header-row">
        <div className="head-1" style={{ fontWeight: "bold" }}>{orderType}</div>
        <div className="head-2"><FaBell className="nav-icon" /></div>
        <div className="head-3"><FaUser className="nav-icon" /></div>
      </div>

      <h3>Order Summary</h3>

      <div className="items">
        {cart.length === 0 ? (
          <p style={{ textAlign: "center" }}>No Item Selected</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((c, i) => (
                <tr key={i}>
                  <td>{c.name}</td>
                  <td>₹{c.price * c.qty}</td>
                  <td>
                    <div className="qty-controls">
                      <button onClick={() => updateQty(c.name, c.qty - 1)} disabled={c.qty <= 1}>-</button>
                      <span>{c.qty}</span>
                      <button onClick={() => updateQty(c.name, c.qty + 1)}>+</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="payment-total">
        <button className="split-btn">Split</button>
        <div className="total-text">Total : ₹{totalAmount}</div>
      </div>
      <div className="payment-actions">
        <button className="payment-btn"><FaMoneyBillWave size={12} />cash</button>
        <button className="payment-btn"><FaCreditCard size={12} />Card</button>
        <button className="payment-btn"><FaMobileAlt size={12} />UPI</button>
        <button className="payment-btn"><FaWallet size={12} />Others</button>
      </div>

      <div className="order-actions">
        <button className="btn">Save</button>
        <button className="btn primary">Save & Print</button>
        <button className="btn danger">Save & ebill</button>
        <button className="btn danger">KOT</button>
        <button className="btn primary">KOT & Print</button>
        <button className="btn">Hold</button>
      </div>
    </section>
  );
}

export default OrderSummary;
