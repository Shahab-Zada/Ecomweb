import React, { useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

import carousel1 from "../Assets/carousel1.png";
import carousel2 from "../Assets/Carousel2.png";
import carousel3 from "../Assets/carousel3.png";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
const [feedbacks, setFeedbacks] = useState([]);
const [loadingFeedbacks, setLoadingFeedbacks] = useState(true);
const [errorFeedbacks, setErrorFeedbacks] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [blogloading, setblogLoading] = useState(true);
  const [error, setError] = useState("");
const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");
 
  useEffect(() => {
  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/blogs");
      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
      }
      const data = await res.json();
      setBlogs(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load blogs");
    } finally {
      setblogLoading(false);
    }
  };

  fetchBlogs();
}, []);



  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/auth/bestseller");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  useEffect(() => {
  const fetchFeedbacks = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/feedback");
      if (!res.ok) throw new Error("Failed to fetch feedbacks");
      const data = await res.json();
      setFeedbacks(data);
    } catch (err) {
      console.error(err);
      setErrorFeedbacks("Could not load feedbacks.");
    } finally {
      setLoadingFeedbacks(false);
    }
  };

  fetchFeedbacks();
}, []);

  const handleViewProduct = (id) => {
  
      navigate(`/product/${id}`);

  };

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated) {
      alert("Login required to add to cart.");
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
        body: JSON.stringify({ productId }),
      });

      const result = await res.json();
      if (res.ok) {
        alert("✅ Product added to your cart.");
      } else {
        alert(result.message || "⚠️ Could not add to cart.");
      }
    } catch (err) {
      console.error("Add to cart error:", err);
      alert("❌ Server error. Try again later.");
    }
  };

  


  return (
    <div className="container-fluid px-0">
      {/* CSS for carousel & product grid */}
      <style>{`
        .carousel-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
        }

        .carousel-aspect-ratio {
          position: relative;
          width: 100%;
          height: 670px;
        }

        .carousel-aspect-ratio img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 95%;
   
        }

        @media (max-width: 1200px) {
          .carousel-aspect-ratio {
            height: 500px;
          }
        }
        @media (max-width: 992px) {
          .carousel-aspect-ratio {
            height: 400px;
          }
        }
        @media (max-width: 768px) {
          .carousel-aspect-ratio {
            height: 300px;
          }
        }
        @media (max-width: 576px) {
          .carousel-aspect-ratio {
            height: 250px;
          }
        }
           @media (max-width: 320px) {
          .carousel-aspect-ratio {
            height: 180px;
          }
        }

        .responsive-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 24px;
        }
      `}</style>

      {/* ✅ Carousel */}
      <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="carousel-wrapper">
              <div className="carousel-aspect-ratio">
                <img src={carousel1} alt="Slide 1" />
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="carousel-wrapper">
              <div className="carousel-aspect-ratio">
                <img src={carousel2} alt="Slide 2" />
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="carousel-wrapper">
              <div className="carousel-aspect-ratio">
                <img src={carousel3} alt="Slide 3" />
              </div>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="prev"
        >
          
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="next"
        >
         
        </button>
      </div>

      {/* ✅ Bestseller Section */}
      <div className="text-center my-5">
        <h2 className="fw-bold text-success">🔥 Explore Our Bestsellers</h2>
        <p className="text-muted fs-5">
          Crafted for wellness, designed for your life. Browse through our bestselling products and choose what your body deserves.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : (
        <div className="container p-2">
          <div className="responsive-grid">
            {products.map((product) => (
              <motion.div
                key={product._id}
                className="card shadow-sm border-1 rounded-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: "280px"}}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-success fw-bold">{product.name}</h5>
                  <p className="fw-bold text-primary mb-3">{product.price} PKR</p>
                  <div className="d-flex gap-2 mt-auto">
                    <motion.button
                      onClick={() => handleViewProduct(product._id)}
                      className="btn btn-sm btn-outline-primary rounded-pill flex-fill"
                    
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Details
                    </motion.button>
                    <motion.button
                      onClick={() => handleAddToCart(product._id)}
                      className="btn btn-sm btn-outline-success rounded-pill flex-fill"
                      disabled={!isAuthenticated}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
        <div className="container py-5">

  <motion.h1
    className=" fw-bold text-center mb-3 text-success"
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
  >
    Welcome to Our Blog
  </motion.h1>

  <section className="mb-5">
    <motion.h2
      className="h2 fw-bold mb-4 text-center text-success"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      Latest Blog
    </motion.h2>

    {loading && (
      <div className="text-center">
        <div className="spinner-border text-primary" role="status" />
      </div>
    )}

    {error && (
      <motion.p
        className="text-danger text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {error}
      </motion.p>
    )}

    {!blogloading && !error && blogs.length > 0 && (
      <motion.div
        className="card shadow-lg border-0 mb-4"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        whileHover={{
          scale: 1.02,
          boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
        }}
        style={{ overflow: "hidden", borderRadius: "1rem" }}
      >
        <div className="card-body">
          <h3 className="card-title h4 fw-bold text-primary">
            {blogs[0].title}
          </h3>
          <h6 className="card-subtitle mb-3 text-muted">
            By {blogs[0].author} •{" "}
            {new Date(blogs[0].date).toLocaleDateString()}
          </h6>

   
          <div className=" text-black">
            {blogs[0].content
              .split(/\n\s*\n/) 
              .slice(0, 20) 
              .map((para, idx) => (
                <p key={idx} className="mb-2" style={{ textAlign: "justify" }}>
                  {para.length > 500 ? para.substring(0, 500) + "…" : para}
                </p>
              ))}
          </div>

          <motion.a
            href="/blogs"
            className="btn btn-lg mt-4"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px #2575fc",
              backgroundColor: "#2575fc",
              color: "#fff",
            }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: "linear-gradient(90deg, #56ab2f 0%, #a8e063 100%)",
              color: "black",
              border: "none",
              borderRadius: "50px",
              padding: "0.50rem 1.5rem",
              fontWeight: "500",
            }}
          >
            Read More Blogs →
          </motion.a>
        </div>
      </motion.div>
    )}
  </section>
</div>

    

<div className="container my-5">
  <div className="text-center mb-4">
    <h2 className="fw-bold text-success">💬 What Our Customers Say</h2>
    <p className="text-muted fs-5">
      We value every feedback we receive from our customers. Here are some of their thoughts about our products and services.
    </p>
  </div>

  {loadingFeedbacks ? (
    <div className="text-center py-4">
      <div className="spinner-border text-success" role="status"></div>
    </div>
  ) : errorFeedbacks ? (
    <div className="alert alert-danger text-center">
      {errorFeedbacks || "❌ Failed to load feedback. Please try again later."}
    </div>
  ) : feedbacks.length === 0 ? (
    <div className="alert alert-info text-center">No feedback available yet.</div>
  ) : (
    <>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {(showAll ? feedbacks : feedbacks.slice(0, 4)).map((fb, index) => (
          <motion.div
            key={fb._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex align-items-center gap-2 mb-3">
                  {fb.photoUrl && (
                    <img
                      src={fb.photoUrl}
                      alt={fb.name}
                      className="rounded-circle"
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                      }}
                    />
                  )}
                  <h6 className="fw-bold text-primary mb-0">{fb.name}</h6>
                </div>
                <p className="card-text small ">{fb.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {feedbacks.length > 4 && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn btn-outline-success rounded-pill"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </>
  )}
</div>

    
    
    </div>
  
  );
};

export default Home;
