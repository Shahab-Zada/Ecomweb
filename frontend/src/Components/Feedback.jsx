import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaFacebook, FaInstagram } from "react-icons/fa";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (userId) {
      setAuthenticated(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const userId = localStorage.getItem("userId");
    if (!userId) {
      setMessage("❌ User not authenticated.");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("name", name);
    formData.append("text", text);
    formData.append("photo", photo);

    try {
      const res = await fetch("http://localhost:8000/api/auth/feedback", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to submit feedback");

      setMessage("✅ Feedback submitted successfully!");
      setName("");
      setText("");
      setPhoto(null);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to submit feedback.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
    

      {/* Contact Section */}
        <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-4"
      >
        <h2 className="text-success"><strong>Contact US </strong></h2>
        <p>
         Feel free and contact us.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-light p-4 rounded-3 mb-5 shadow-sm"
      >
        <div className="row">
          <div className="col-md-6 mb-3 mb-md-0">
            <h4 className="text-dark fw-semibold mb-3 ">
              <FaPhoneAlt className="me-2  " /> Contact Information
            </h4>
            <p>
              Our team is always here to help you with any questions, suggestions, or feedback. Reach out to us anytime through the following channels:
            </p>
            <ul className="list-unstyled fs-6">
              <li className="mb-2">
                <FaPhoneAlt className="me-2 text-primary" /> +92 347 4363636
              </li>
              <li>
                <FaEnvelope className="me-2 text-primary" /> Email Addresses:
                <ul className="ms-4 mt-2">
                  {[
                    "info@drfazalherbiotics.com",
                    "mehboob86@yahoo.com",
                    "mehboob@unizwa.edu.om",
                    "cs@herbiotics.com.pk",
                    "info@herbiotics.com.pk",
                    "business@herbiotics.com.pk",
                  ].map((email, idx) => (
                    <li
                      key={idx}
                      className="text-break mb-1"
                      style={{ wordBreak: "break-word", overflowWrap: "break-word" }}
                    >
                      <a
                        href={`mailto:${email}`}
                        className="text-decoration-none text-dark"
                      >
                        {email}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
            <h5 className="fw-bold mb-3">
              📱 Follow Us on Social Media
            </h5>
            <p>Stay connected with us for latest updates, news, and offers.</p>
            <div className="d-flex gap-4 fs-3">
              <a
                href="https://facebook.com/herbiotics"
                target="_blank"
                rel="noreferrer"
                className="text-primary"
              >
                <FaFacebook />
              </a>
              <a
                href="https://instagram.com/herbiotics"
                target="_blank"
                rel="noreferrer"
                className="text-danger"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {message && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`alert ${message.startsWith("✅") ? "alert-success" : "alert-danger"}`}
        >
          {message}
        </motion.div>
      )}

      {/* Feedback Form */}
        <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-4"
      >
        <h2 className="text-success"><strong>We Value Your Feedback!</strong></h2>
        <p>
          Thank you for being a part of our journey. Please feel free to reach out or share your honest feedback about your experience with our company.
        </p>
      </motion.div>
      {authenticated ? (
        <motion.form
          onSubmit={handleSubmit}
          className="card p-4 shadow-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Feedback</label>
            <textarea
              className="form-control"
              placeholder="Write your feedback here…"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Your Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files[0])}
              className="form-control"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-100"
          >
            {loading ? "Submitting…" : "Submit Feedback"}
          </button>
        </motion.form>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="alert alert-warning text-center"
        >
          Please log in to submit your feedback.
        </motion.div>
      )}
    </div>
  );
}
