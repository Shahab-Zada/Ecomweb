import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Add = () => {
  const [activeTab, setActiveTab] = useState("products");

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: null,
  });
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);


   const [blogs, setBlogs] = useState([]);
  const [blogForm, setBlogForm] = useState({
    title: "",
    content: "",
    author: "",
  });



  const fetchBlogs = async () => {
    const res = await fetch("http://localhost:8000/api/auth/blogs");
    const data = await res.json();
    setBlogs(data);
  };



  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err.message);
    }
  };
useEffect(() => {
    
    if (activeTab === "blogs") fetchBlogs();
  }, [activeTab]);

 
  const [editingBlogId, setEditingBlogId] = useState(null);

   const handleBlogSubmit = async (e) => {
    e.preventDefault();
    const url = editingBlogId
      ? `http://localhost:8000/api/auth/blogs/${editingBlogId}`
      : "http://localhost:8000/api/auth/blogs";
    const method = editingBlogId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...blogForm,
        author: blogForm.author || "Admin",
      }),
    });

    setBlogForm({ title: "", content: "", author: "" });
    setEditingBlogId(null);
    fetchBlogs();
  };


    const handleEditBlog = (b) => {
    setBlogForm({
      title: b.title,
      content: b.content,
      author: b.author,
    });
    setEditingBlogId(b._id);
  };


  
  const handleDeleteBlog = async (id) => {
    await fetch(`http://localhost:8000/api/auth/blogs/${id}`, { method: "DELETE" });
    fetchBlogs();
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    data.append("price", form.price);
    data.append("description", form.description);
    data.append("category", form.category);
    if (form.image) data.append("image", form.image);

    try {
      const url = editingId
        ? `http://localhost:8000/api/auth/products/${editingId}`
        : "http://localhost:8000/api/auth/addproducts";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, { method, body: data });
      if (!res.ok) throw new Error("Failed to submit product");

      alert(editingId ? "Product updated!" : "Product uploaded!");
      setForm({ name: "", price: "", description: "", category: "", image: null });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      image: null,
    });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const res = await fetch(`http://localhost:8000/api/auth/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete product");
      alert("Product deleted!");
      fetchProducts();
    } catch (err) {
      console.error(err.message);
    }
  };

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/myorder");
      const data = await res.json();
      if (Array.isArray(data)) {
        setOrders(data);
      } else {
        console.error("Unexpected response for orders:", data);
        setOrders([]);
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err.message);
      setOrders([]);
    }
  };

  const handleDeliver = async (order) => {
    if (!window.confirm("Mark this order as delivered?")) return;

    try {
      const res = await fetch(
        `http://localhost:8000/api/auth/orders/${order._id}/deliver`,
        { method: "POST" }
      );

      if (!res.ok) throw new Error("Failed to mark as delivered");

      alert("Order marked as delivered and email sent!");
      fetchOrders();
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    if (activeTab === "orders") fetchOrders();
  }, [activeTab]);

  return (
    <div className="container my-5">
      <ul className="nav nav-tabs mb-4">
        {["products", "orders","blogs"].map((tab) => (
          <li className="nav-item" key={tab}>
            <button
              className={`nav-link ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          </li>
        ))}
      </ul>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === "products" && (
          <>
            <div className="bg-white shadow rounded-4 p-5 mb-5">
              <h2 className="mb-4 text-center fw-bold text-primary">
                {editingId ? "Edit Product" : "Add New Product"}
              </h2>
              <form onSubmit={handleProductSubmit} className="row g-3">
                <div className="col-md-6">
                  <input
                    name="name"
                    className="form-control"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Product name"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    name="price"
                    type="number"
                    className="form-control"
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="Price"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    name="category"
                    className="form-control"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder="Category"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="file"
                    name="image"
                    className="form-control"
                    accept="image/*"
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        image: e.target.files[0],
                      }))
                    }
                    required={!editingId}
                  />
                </div>
                <div className="col-12">
                  <textarea
                    name="description"
                    className="form-control"
                    rows="3"
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Description"
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100">
                    {editingId ? "Update Product" : "Add Product"}
                  </button>
                </div>
              </form>
            </div>

            <div className="row">
              {products.map((p) => (
                <div className="col-md-3 mb-4" key={p._id}>
                  <motion.div
                    className="card h-100 shadow-sm"
                    whileHover={{ scale: 1.03 }}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="card-img-top"
                      style={{ height: "280px", objectFit: "cover" }}
                    />
                    <div className="card-body d-flex flex-column">
                      <h5>{p.name}</h5>
                      <p>{p.price} PKR</p>
                      <div className="d-flex gap-2 mt-auto">
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => handleEdit(p)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(p._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="mb-4">Customer Orders</h2>

            {orders.length === 0 ? (
              <p>No orders found.</p>
            ) : (
              <div>
                {/* Table view for medium and up */}
                <div className="d-none d-md-block">
                  <div className="table-responsive">
                    <table className="table table-striped align-middle">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Email</th>
                          <th>Address</th>
                          <th>Products</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order._id}>
                            <td>{order._id}</td>
                            <td>{order.fullName}</td>
                            <td>{order.email}</td>
                            <td>
                              <small>{order.address}</small>
                            </td>
                            <td>
                              {order.products.map((item, idx) => (
                                <div key={idx}>
                                  {item.name} × {item.quantity}
                                </div>
                              ))}
                            </td>
                            <td>
                              {!order.isPaid && (
                                <button
                                  className="btn btn-sm btn-success"
                                  onClick={() => handleDeliver(order)}
                                >
                                  Send Delivery Email
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Card view for small screens */}
                <div className="d-md-none">
                  {orders.map((order) => (
                    <div key={order._id} className="card mb-3 shadow-sm">
                      <div className="card-body">
                        <h6 className="card-title fw-bold">
                          Order ID: {order._id}
                        </h6>
                        <p className="mb-1">
                          <strong>Customer:</strong> {order.fullName}
                        </p>
                        <p className="mb-1">
                          <strong>Email:</strong> {order.email}
                        </p>
                        <p className="mb-1">
                          <strong>Address:</strong>{" "}
                          <small>{order.address}</small>
                        </p>
                        <p className="mb-2">
                          <strong>Products:</strong>
                        </p>
                        <ul className="ps-3">
                          {order.products.map((item, idx) => (
                            <li key={idx}>
                              {item.name} × {item.quantity}
                            </li>
                          ))}
                        </ul>
                        {!order.isPaid && (
                          <button
                            className="btn btn-sm btn-success mt-2"
                            onClick={() => handleDeliver(order)}
                          >
                            Send Delivery Email
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}


        {activeTab === "blogs" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2>{editingBlogId ? "Edit Blog" : "Add Blog"}</h2>
          <form onSubmit={handleBlogSubmit} className="mb-4">
            <input
              className="form-control mb-2"
              placeholder="Title"
              value={blogForm.title}
              onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
              required
            />
            <textarea
              className="form-control mb-2"
              placeholder="Content"
              value={blogForm.content}
              onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
              required
            />
            <input
              className="form-control mb-2"
              placeholder="Author"
              value={blogForm.author}
              onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
            />
            <button className="btn btn-primary" type="submit">
              {editingBlogId ? "Update Blog" : "Add Blog"}
            </button>
          </form>

          <div className="row">
            {blogs.map((b) => (
              <div className="col-md-4" key={b._id}>
                <div className="card mb-3">
                  <div className="card-body">
                    <h5>{b.title}</h5>
                    <p className="text-muted">by {b.author}</p>
                    <p>{b.content.slice(0, 100)}...</p>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => handleEditBlog(b)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteBlog(b._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      </motion.div>
    </div>
  );
};

export default Add;
