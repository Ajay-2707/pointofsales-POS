import React, { useState } from "react";
import "../styles/CustomerForm.css";

export default function CustomerForm({ addToCart, onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    landmark: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <div className="customer-form">
      <h2 className="table-header">Delivery - Customer Details</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Customer Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email (optional)"
          value={formData.email}
          onChange={handleChange}
        />
        <textarea
          name="address"
          placeholder="Full Address"
          value={formData.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={formData.pincode}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="landmark"
          placeholder="Landmark (optional)"
          value={formData.landmark}
          onChange={handleChange}
        />
        <textarea
          name="notes"
          placeholder="Order Notes (optional)"
          value={formData.notes}
          onChange={handleChange}
        />

        <div className="form-actions">
          <button type="submit">Save Customer</button>
          <button
            type="button"
            onClick={() => addToCart("Sample Item")}
          >
            Add Sample Item
          </button>
        </div>
      </form>
    </div>
  );
}
