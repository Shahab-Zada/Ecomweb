import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Checkout = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!state) {
      navigate("/cart");
    }
  }, [state, navigate]);

  if (!state) return null;

  const { selectedItems, grandTotal } = state;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fullName || !email || !address) {
      alert("Please fill in all customer details.");
      return;
    }

    const orderData = {
      userId,
      fullName,
      email,
      address,
      products: selectedItems.map((item) => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
      })),
      total: grandTotal,
      paymentMethod,
    };

    setLoading(true);

    try {
      if (paymentMethod === "cod") {
        await placeCODOrder(orderData);
      } else if (paymentMethod === "easypaisa") {
        await placeEasypaisaOrder(orderData);
      } else if (paymentMethod === "jazzcash") {
        await placeJazzcashOrder(orderData);
      }
    } catch (err) {
      console.error(err);
      alert(err.message || "Error while processing order.");
    } finally {
      setLoading(false);
    }
  };

  const placeCODOrder = async (orderData) => {
    const res = await fetch("http://localhost:8000/api/auth/order/cod", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Failed to place COD order.");

    alert("Order placed successfully with Cash on Delivery!");
    navigate("/shop");
  };

  const placeEasypaisaOrder = async (orderData) => {
    const res = await fetch("http://localhost:8000/api/auth/payment/easypaisa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    const data = await res.json();

    if (!res.ok || !data.paymentUrl) {
      throw new Error("Failed to initialize Easypaisa payment.");
    }

    window.location.href = data.paymentUrl;
  };

  const placeJazzcashOrder = async (orderData) => {
    const res = await fetch("http://localhost:8000/api/auth/payment/jazzcash", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    const data = await res.json();

    if (!res.ok || !data.paymentUrl) {
      throw new Error("Failed to initialize JazzCash payment.");
    }

    window.location.href = data.paymentUrl;
  };

  const paymentOptions = [
    { value: "easypaisa", label: "EasyPaisa" },
    { value: "jazzcash", label: "JazzCash" },
    { value: "cod", label: "Cash on Delivery" },
  ];

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold text-dark text-center">Checkout</h2>

      <form onSubmit={handleSubmit} className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm rounded-4 p-4">
            <h4 className="mb-3">Customer Details</h4>

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                className="form-control"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <h4 className="my-3">Order Summary</h4>

            {selectedItems.map((item, index) => (
              <div key={index} className="mb-3 border-bottom pb-2">
                <div className="row g-2">
                  <div className="col-md-4">
                    <label className="form-label">Product ID</label>
                    <input
                      type="text"
                      className="form-control"
                      value={item.productId}
                      disabled
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={item.name}
                      disabled
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      value={item.quantity}
                      disabled
                    />
                  </div>
                </div>
              </div>
            ))}

            <div className="mb-3">
              <label className="fw-bold">Total Amount</label>
              <input
                type="text"
                className="form-control"
                value={`${grandTotal} PKR`}
                disabled
              />
            </div>

            <div className="mb-3">
              <label className="fw-bold">Select Payment Method</label>
              <select
                className="form-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                {paymentOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100 rounded-3"
              disabled={loading}
            >
              {loading ? "Processing..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
