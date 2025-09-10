import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/auth/product/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert("Please login to add product to cart.");
      navigate("/login");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8000/api/auth/cart/add`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId: id }),
      });

      const result = await res.json();
      if (res.ok) {
        alert("✅ Product added to cart.");
      } else {
        alert(result.message || "⚠️ Could not add to cart.");
      }
    } catch (err) {
      console.error("Add to cart error:", err);
      alert("❌ Server error.");
    }
  };

  const parseDescription = (description) => {
    const lines = description.split("\n");
    const elements = [];
    let currentList = null;

    const fadeInVariant = {
      hidden: { opacity: 0, y: 20 },
      visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.4 },
      }),
    };

    let animationIndex = 0;

    const headingsWithIcons = {
      "Type:": "🧪 Type:",
      "Dosage:": "💊 Dosage:",
      "Pack Size:": "📦 Pack Size:",
      "Storage:": "🧊 Storage:",
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      if (trimmed.startsWith("•")) {
        if (!currentList) currentList = [];
        currentList.push(trimmed.slice(1).trim());
      } else {
        if (currentList) {
          elements.push(
            <motion.ul
              key={`ul-${index}`}
              custom={animationIndex++}
              variants={fadeInVariant}
              initial="hidden"
              animate="visible"
              className="mb-2 text-dark"
            >
              {currentList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </motion.ul>
          );
          currentList = null;
        }

        const headingText = headingsWithIcons[trimmed]
          ? headingsWithIcons[trimmed]
          : trimmed;

        if (trimmed.endsWith(":")) {
          elements.push(
            <motion.h5
              key={`heading-${index}`}
              custom={animationIndex++}
              variants={fadeInVariant}
              initial="hidden"
              animate="visible"
              className="mt-4 fw-bold text-dark"
            >
              {headingText}
            </motion.h5>
          );
        } else if (trimmed !== "") {
          elements.push(
            <motion.p
              key={`p-${index}`}
              custom={animationIndex++}
              variants={fadeInVariant}
              initial="hidden"
              animate="visible"
              className="mb-2 text-dark"
            >
              {trimmed}
            </motion.p>
          );
        }
      }
    });

    if (currentList) {
      elements.push(
        <motion.ul
          key="ul-last"
          custom={animationIndex++}
          variants={fadeInVariant}
          initial="hidden"
          animate="visible"
          className="mb-2 text-dark"
        >
          {currentList.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </motion.ul>
      );
    }

    return elements;
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (!product) {
    return <p className="text-center text-danger">Product not found.</p>;
  }

  return (
    <div className="container py-5">
      <motion.div
        className="row justify-content-center align-items-start shadow-lg rounded-4 p-4 bg-white"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="col-md-4 mb-4 mb-md-0"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded-4 shadow-sm w-100 h-100 "
            style={{ maxHeight: "100%",maxWidth: "100%" }}
          />
        </motion.div>

        <div className="col-md-6 d-flex flex-column justify-content-between">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="fw-bold text-primary mb-3">{product.name}</h2>
            <h4 className="fw-bold text-success mb-4">{product.price} PKR</h4>

            
            <div className="fs-6 text-dark">
              {parseDescription(product.description)}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-success rounded-pill px-4 py-2 mb-4 shadow-sm"
              onClick={handleAddToCart}
              disabled={!isAuthenticated}
            >
              Add to Cart
            </motion.button>

          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetail;
