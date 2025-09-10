const express = require("express");
const router = express.Router();
const multer = require("multer");

const path = require("path");
const verifyToken=require("../midlleware/authmidllleware")
const { registerUser, loginUser,addToCart,getCart,createProduct,getProducts,markOrderDelivered,getAdminOrders,getProductById,getAllProducts,updateProduct ,deleteProduct,getBestSellerProducts,removeCartItem,updateCartItemQuantity,placeCODOrder,submitFeedback,getAllFeedbacks,getBlogs,updateBlog,deleteBlog,addBlog} = require("../controllers/authcontroller");

const upload = multer({ dest: "uploads/" });
router.post("/login",loginUser);
router.post("/register",registerUser);
router.post("/cart/add", verifyToken, addToCart);
router.get("/cart", verifyToken, getCart);
router.get("/bestseller", getBestSellerProducts);
router.patch("/cart/:productId", verifyToken, updateCartItemQuantity);
router.delete("/cart/:productId", verifyToken,removeCartItem);
router.post("/addproducts", upload.single("image"), createProduct);
router.get("/product/:id", getProductById);
router.get("/products", getAllProducts);
router.get("/feedback", getAllFeedbacks);
router.delete("/products/:id", deleteProduct);
router.put("/products/:id", upload.single("image"), updateProduct);
router.get("/products", getProducts);
router.get("/myorder", getAdminOrders);
router.post("/order/cod", placeCODOrder);
router.post("/orders/:id/deliver", markOrderDelivered);
router.post('/feedback',upload.single('photo'),submitFeedback);
router.get("/blogs", getBlogs);
router.post("/blogs",addBlog);
router.put("/blogs/:id", updateBlog);
router.delete("/blogs/:id", deleteBlog);
module.exports = router;

