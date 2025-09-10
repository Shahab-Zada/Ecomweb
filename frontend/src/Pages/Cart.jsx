import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const DELIVERY_FEE = 300;

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");

  useEffect(() => {
    if (!isAuthenticated) {
      alert("Please log in to view your cart.");
      navigate("/login");
      return;
    }
    fetchCart();
  }, [isAuthenticated, navigate]);

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/cart", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();

      if (res.ok) {
        const itemState = {};
        data.items.forEach((item) => {
          itemState[item.productId] = true;
        });
        setCartItems(data.items || []);
        setSelectedItems(itemState);
      } else {
        throw new Error(data.message || "Failed to load cart");
      }
    } catch (err) {
      console.error(err);
      alert("Could not fetch cart. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      const res = await fetch(`http://localhost:8000/api/auth/cart/${productId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ quantity: newQuantity }),
      });

      if (res.ok) {
        setCartItems((prev) =>
          prev.map((item) =>
            item.productId === productId ? { ...item, quantity: newQuantity } : item
          )
        );
      } else {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to update quantity");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update quantity");
    }
  };

  const removeItem = async (productId) => {
    try {
      const res = await fetch(`http://localhost:8000/api/auth/cart/${productId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.ok) {
        setCartItems((prev) => prev.filter((item) => item.productId !== productId));
        setSelectedItems((prev) => {
          const updated = { ...prev };
          delete updated[productId];
          return updated;
        });
      } else {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to remove item");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to remove item");
    }
  };

  const handleCheckboxChange = (productId) => {
    setSelectedItems((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      if (selectedItems[item.productId]) {
        return total + parseFloat(item.price) * item.quantity;
      }
      return total;
    }, 0);
  };

  const subtotal = getSubtotal();
  const grandTotal = subtotal > 0 ? subtotal + DELIVERY_FEE : 0;

  const proceedToCheckout = () => {
    const selected = cartItems.filter(item => selectedItems[item.productId]);
    if (selected.length === 0) {
      alert("Please select at least one item to proceed.");
      return;
    }

    navigate("/checkout", {
      state: {
        selectedItems: selected,
        subtotal,
        grandTotal,
      },
    });
  };

  return (
    <div className="container py-5 mt-3">
      <h2 className="mb-4 fw-bold text-dark text-center">🛒 Your Shopping Cart</h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : cartItems.length === 0 ? (
        <p className="text-muted text-center">Your cart is empty.</p>
      ) : (
        <div className="row g-4">
          {/* Left - Products */}
          <div className="col-lg-8">
            {cartItems.map((item) => (
              <div
                className="d-flex flex-column flex-md-row align-items-center border rounded-4 p-3 mb-3 shadow-sm bg-white"
                key={item.productId}
              >
                <input
                  type="checkbox"
                  className="form-check-input me-md-3 mb-2 mb-md-0"
                  checked={!!selectedItems[item.productId]}
                  onChange={() => handleCheckboxChange(item.productId)}
                />
                <img
                  src={item.image}
                  alt={item.name}
                  className="me-md-3 rounded"
                  style={{ width: "100px", height: "100px", objectFit: "cover" }}
                />
                <div className="flex-grow-1 text-center text-md-start">
                  <h6 className="fw-semibold mb-1">{item.name}</h6>
                  <div className="d-flex justify-content-center justify-content-md-start align-items-center gap-2 my-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="fw-bold">
                    {(parseFloat(item.price) * item.quantity).toFixed(2)} PKR
                  </div>
                </div>
                <button
                  className="btn btn-outline-danger btn-sm ms-md-3 mt-3 mt-md-0"
                  onClick={() => removeItem(item.productId)}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>

          {/* Right - Summary */}
          <div className="col-lg-4 ">
            <div className="border rounded-4 p-4 shadow-sm bg-light">
              <h5 className="fw-bold mb-3 text-center text-md-start">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>{subtotal.toFixed(2)} PKR</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Delivery Charges</span>
                <span>{subtotal > 0 ? DELIVERY_FEE.toFixed(2) : "0.00"} PKR</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold mb-3">
                <span>Total</span>
                <span>{grandTotal.toFixed(2)} PKR</span>
              </div>
              <button
                className="btn btn-dark w-100 mt-2 rounded-3"
                disabled={subtotal === 0}
                onClick={proceedToCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
