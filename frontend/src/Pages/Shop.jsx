import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import carousel1 from "../Assets/Carousel2.png";
import carousel2 from "../Assets/carousel3.png";
import carousel3 from "../Assets/Carousel2.png";
import carousel4 from "../Assets/carousel3.png";
const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    category: "All",
    minPrice: "",
    maxPrice: "",
    search: "",
  });
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/products");
      const data = await res.json();
      setProducts(data);
      setFilteredProducts(data);

      const uniqueCategories = [
        "All",
        ...Array.from(new Set(data.map((p) => p.category))),
      ];
      setCategories(uniqueCategories);
    } catch (err) {
      console.error("Failed to fetch products:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = [...products];

    if (filters.category !== "All") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.minPrice) {
      filtered = filtered.filter(
        (p) => parseFloat(p.price) >= parseFloat(filters.minPrice)
      );
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(
        (p) => parseFloat(p.price) <= parseFloat(filters.maxPrice)
      );
    }

    if (filters.search) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [filters, products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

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
    <div>

   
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
              height: 90%;
       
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
                height: 200px;
              }
            }
               @media (max-width: 320px) {
              .carousel-aspect-ratio {
                height: 120px;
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
              <div className="carousel-item">
                <div className="carousel-wrapper">
                  <div className="carousel-aspect-ratio">
                    <img src={carousel4} alt="Slide 4" />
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
    <motion.div
      className="container my-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="mb-4 text-center text-primary fw-bold">
        🛒 Shop Our Products
      </h2>

      {/* Filters */}
      <div className="bg-light p-4 rounded shadow-sm mb-4">
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label fw-semibold">Category</label>
            <select
              name="category"
              value={filters.category}
              onChange={handleChange}
              className="form-select rounded-pill"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label fw-semibold">Min Price</label>
            <input
              type="number"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleChange}
              className="form-control rounded-pill"
              placeholder="$"
            />
          </div>

          <div className="col-md-2">
            <label className="form-label fw-semibold">Max Price</label>
            <input
              type="number"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleChange}
              className="form-control rounded-pill"
              placeholder="$"
            />
          </div>

          <div className="col-md-5">
            <label className="form-label fw-semibold">Search by Name</label>
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={handleChange}
              className="form-control rounded-pill"
              placeholder="Search products..."
            />
          </div>
        </div>
      </div>

      {/* Products */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="container p-2">
          <div
            className="responsive-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "24px",
            }}
          >
            {filteredProducts.map((product) => (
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
                  <h5 className="card-title text-success fw-semibold">
                    {product.name}
                  </h5>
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
        
      ) : (
        <p className="text-center text-muted">
          No products found matching your criteria.
        </p>
      )}
      
    </motion.div>
     </div>
  );
};

export default Shop;
