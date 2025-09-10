import React, { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../Assets/banner1.png";

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    setIsAuthenticated(!!token);
    setRole(storedRole);
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setRole(null);
    navigate("/");
  };

  const closeMenu = () => setIsOpen(false);

  const commonLinks = [
    { to: "/home", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/about", label: "About" },
    { to: "/contactus", label: "Contact Us" },
  ];

  const userLinks = [{ to: "/cart", label: "Cart" }];
  const adminLinks = [{ to: "/admin", label: "Admin Panel" }];

  return (
    <>
      <nav className="navbar navbar-expand-lg modern-navbar sticky-top">
        <div className="container">
          <NavLink
            className="navbar-brand d-flex align-items-center"
            to="/home"
            onClick={closeMenu}
          >
            <img src={logo} alt="Logo" className="w-100" />
          </NavLink>

          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-controls="navbarNav"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
            id="navbarNav"
          >
            <ul className="navbar-nav ms-auto align-items-center gap-2">
              {commonLinks.map((link, index) => (
                <li className="nav-item" key={index}>
                  <NavLink
                    className="nav-link beautiful-link"
                    to={link.to}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}

              {isAuthenticated &&
                role === "user" &&
                userLinks.map((link, index) => (
                  <li className="nav-item" key={index}>
                    <NavLink
                      className="nav-link beautiful-link"
                      to={link.to}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}

              {isAuthenticated &&
                role === "admin" &&
                adminLinks.map((link, index) => (
                  <li className="nav-item" key={index}>
                    <NavLink
                      className="nav-link beautiful-link"
                      to={link.to}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}

              {!isAuthenticated && (
                <li className="nav-item">
                  <button
                    className="btn btn-outline-dark rounded-pill px-3 py-1"
                    onClick={() => {
                      closeMenu();
                      navigate("/signup");
                    }}
                  >
                    Signup
                  </button>
                </li>
              )}

              {!isAuthenticated ? (
                <li className="nav-item">
                  <button
                    className="btn btn-primary rounded-pill px-3 py-1"
                    onClick={() => {
                      closeMenu();
                      navigate("/");
                    }}
                  >
                    Login
                  </button>
                </li>
              ) : (
                <li className="nav-item">
                  <button
                    className="btn btn-danger rounded-pill px-3 py-1"
                    onClick={() => {
                      closeMenu();
                      handleLogout();
                    }}
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <style>{`
        .modern-navbar {
          background: linear-gradient(90deg, #ffffff, #f8f9fa);
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          padding: 0.75rem 1rem;
          transition: background 0.3s ease;
        }

        .beautiful-link {
          color: #444;
          text-decoration: none;
          position: relative;
          transition: color 0.2s ease;
          font-weight: 600;
          padding: 0.5rem 0.75rem;
          border-radius: 0.25rem;
          display: inline-block;
        }

        .beautiful-link:hover {
          color: #0d6efd;
        }

        .beautiful-link::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translateX(-50%) scaleX(0);
          transform-origin: center;
          width: 80%;
          height: 3px;
          background: black;
          border-radius: 5px;
          transition: transform 0.3s ease;
        }

        .beautiful-link:hover::after {
          transform: translateX(-50%) scaleX(1);
        }

        .beautiful-link.active {
          color: #0d6efd;
          font-weight: 600;
        }

        .beautiful-link.active::after {
          transform: translateX(-50%) scaleX(1);
        }

        .navbar-nav .btn {
          font-weight: 500;
        }
      `}</style>
    </>
  );
}
