import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/auth/blogs");
        if (!res.ok) throw new Error("Failed to fetch blogs");
        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container py-5">
      {/* Beautiful Gradient Header */}
      <motion.h1
        className="fw-bold text-center mb-3 text-success"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Welcome to Our Blog
      </motion.h1>

      <motion.h2
        className="h2 fw-bold mb-4 text-center text-success"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Latest Blogs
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

      <div className="row g-4 mt-4">
        {!loading &&
          !error &&
          blogs.map((blog, idx) => (
            <motion.div
              key={blog._id}
              className="col-12 col-md-12  col-lg-12 mx-auto mb-5 border-1"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
              }}
            >
              <div
                className="card shadow-sm border-0"
                style={{ overflow: "hidden", borderRadius: "1rem" }}
              >
                <div
                  style={{
                    height: "5px",
                    background:
                      "linear-gradient(90deg, #56ab2f 0%, #a8e063 100%)",
                  }}
                />
                <div className="card-body ">
                  <h3 className="card-title h4 fw-bold text-primary">
                    {blog.title}
                  </h3>
                  <h6 className="card-subtitle mb-3 text-muted">
                    By {blog.author} •{" "}
                    {new Date(blog.date).toLocaleDateString()}
                  </h6>

                  {/* Proper Paragraphs */}
                  <div className="card-text text-black">
                    {blog.content
                      .split(/\n\s*\n/)
                      .slice(0, 20)
                      .map((para, idx) => (
                        <p
                          key={idx}
                          className="mb-2"
                          style={{ textAlign: "justify" }}
                        >
                          {para.length > 500
                            ? para.substring(0, 500) + "…"
                            : para}
                        </p>
                      ))}
                  </div>

                  
                </div>
              </div>
            </motion.div>
          ))}
      </div>
    </div>
  );
};

export default Blogs;
