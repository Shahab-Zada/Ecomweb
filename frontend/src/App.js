import { Routes, Route, Navigate } from "react-router-dom";
import Nav from './Components/Nav.jsx'
import Shop from './Pages/Shop.jsx';
import Cart from './Pages/Cart.jsx';
import About from './Pages/About.jsx';
import Login from  './Pages/Login.jsx';
import Signup from './Pages/Signup.jsx';
import Home from './Pages/Home.jsx';
import Productdetails from './Pages/Productdetails.jsx'
import Checkout from "./Pages/Checkout.jsx";
import Admin from "./Pages/Admin.jsx";
import Blogs from "./Pages/Blogs.jsx";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.min.js";
import ContactUs from "./Pages/ContactUs.jsx";


// Function to get authentication data from localStorage
const getAuth = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
 
  return { token, role };
};
<Nav />
// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token, role } = getAuth();

  if (!token) {
    return <Navigate to="/" replace />; // Redirect if user is not logged in
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/home" replace />; // Redirect if user role is not allowed
  }

  return children; // Render the requested page
};

// App Component with Routing
function App() {
  return (
    <>
      <Nav />
      <Routes>
        {/* Public Routes */}
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contactus" element={<ContactUs />} />
         <Route path="/product/:id" element={<Productdetails />} />
         <Route path="/checkout" element={<Checkout />} />
           <Route path="/blogs" element={<Blogs />} />
        {/* Protected Routes */}
      
        <Route
          path="/cart"
          element={
            <ProtectedRoute allowedRoles={[ "user","admin"]}>
              <Cart />
            </ProtectedRoute>
          }
        />



  <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Admin />
            </ProtectedRoute>
          }
        />




        {/* Catch-All Route: Redirect unknown paths to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

    </>
  );
}

export default App;
