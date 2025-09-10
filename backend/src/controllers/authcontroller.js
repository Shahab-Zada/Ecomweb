const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {User, Cart,Product ,Order,Feedback,Blog} = require("../models/userModel");
const express=require("express")
require("dotenv").config();
const cloudinary = require("cloudinary").v2; 
const fs = require("fs");
const fss = require("fs/promises");

const nodemailer = require("nodemailer");
const transporter = require("../config/transporter");
const JWT_SECRET = process.env.JWT_SECRET;
// REGISTER
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: 'user' // explicitly setting default role
    });

    await user.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

// LOGIN
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid email or password' });

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid email or password' });

    // Create token
    const token = jwt.sign(
      { id: user._id, role: user.role},
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Send response
    res.status(200).json({
      token,
      name: user.name,
      email: user.email,
      role: user.role,
      userId:user._id

    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};




const addToCart = async (req, res) => {
  try {
    const userId = req.user.id; // comes from auth middleware
    const { productId } = req.body;

    // Optionally fetch product details from DB
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ user: userId });

    // If no cart exists for user, create a new one
    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [
          {
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ],
      });
    } else {
      // Check if product already in cart
      const itemIndex = cart.items.findIndex(item => item.productId.equals(productId));
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += 1; // increase quantity
      } else {
        cart.items.push({
          productId: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }
    }

    await cart.save();
    return res.status(200).json({ message: "Added to cart", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error adding to cart" });
  }
};

// 2. Get user's cart
const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ user: userId });

    if (!cart) return res.status(200).json({ items: [] });

    return res.status(200).json({ items: cart.items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch cart" });
  }
};

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


const getBestSellerProducts = async (req, res) => {
  try {
    const products = await Product.find({ category: 'Best Seller' });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products.', error });
  }
};
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_KEY,
  api_secret: process.env.CLOUD_SECRET
});

// Create product controller
const createProduct = async (req, res) => {
  try {
    const { name, price, description,category } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: "Image file is required." });
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(file.path, {
      folder: "products",
    });

    // Save product to database
    const product = await Product.create({
      name,
      price,
      description,
      category,
      image: result.secure_url,
    });

    // Clean up local uploaded file
    fs.unlinkSync(file.path);

    res.status(201).json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: error.message || "Server error" });
  }
};




////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// PATCH /api/auth/cart/:productId
const updateCartItemQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Invalid quantity." });
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found." });

    const item = cart.items.find(
      (i) => i.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Product not in cart." });
    }

    item.quantity = quantity;
    await cart.save();

    res.status(200).json({ message: "Quantity updated successfully." });
  } catch (err) {
    console.error("Update cart quantity error:", err);
    res.status(500).json({ message: "Server error." });
  }
};

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


const removeCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found." });

    const initialLength = cart.items.length;

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    if (cart.items.length === initialLength) {
      return res.status(404).json({ message: "Item not found in cart." });
    }

    await cart.save();

    res.status(200).json({ message: "Item removed successfully." });
  } catch (err) {
    console.error("Remove cart item error:", err);
    res.status(500).json({ message: "Server error." });
  }
};

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ message: "Server error" });
  }
};



///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// make sure this is at the top of your file

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, category } = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // ✅ Update text fields if provided
    if (name) product.name = name;
    if (price !== undefined) product.price = price;
    if (description) product.description = description;
    if (category) product.category = category;

    // ✅ Update image if a new file was uploaded
    if (req.file) {
      // 🗑️ Delete the old image from Cloudinary (if exists)
      if (product.cloudinaryPublicId) {
        try {
          await cloudinary.uploader.destroy(product.cloudinaryPublicId);
        } catch (err) {
          console.error("Failed to delete old Cloudinary image:", err);
        }
      }

      // ⬆️ Upload the new image to Cloudinary
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "products",
      });

      // 🗑️ Delete the local file after successful upload
      try {
        await fss.unlink(req.file.path);
        console.log("Deleted local uploaded file:", req.file.path);
      } catch (err) {
        console.error("Failed to delete local file:", err);
      }

      // ✅ Update product with new image info
      product.image = result.secure_url;
      product.cloudinaryPublicId = result.public_id;
    }

    // 💾 Save updated product
    await product.save();

    res.json({ message: "Product updated successfully", product });
  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).json({ message: "Failed to update product" });
  }
};

////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete product" });
  }
};


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Server error" });
  }
};
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const placeCODOrder = async (req, res) => {
  try {
    const {
      userId,
      fullName,
      email,
      address,
      products,
      total,
      paymentMethod,
    } = req.body;

    const order = new Order({
      userId,
      fullName,
      email,
      address,
      products,
      total,
      paymentMethod,
      isPaid: false,
    });

    await order.save();
    res.status(201).json({ message: "Order placed successfully." });
  } catch (error) {
    console.error("COD Order Error:", error);
    res.status(500).json({ message: "Server error while placing order." });
  }
};






////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .sort({ createdAt: -1 }) // newest first
      .limit(20); // optional: limit to latest 20
    res.json(feedbacks);
  } catch (err) {
    console.error("Error fetching feedbacks:", err.message);
    res.status(500).json({ message: "Server error while fetching feedbacks" });
  }
};
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const submitFeedback = async (req, res) => {
  try {
    const { userId, name, text } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'Photo is required' });
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'feedback_photos',
    });

    // Create feedback document
    const feedback = new Feedback({
      userId,
      name,
      text,
      photoUrl: result.secure_url,
    });

    await feedback.save();

    res.status(201).json({ message: 'Feedback submitted', feedback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const getAdminOrders = async (req, res) => {
  try {
    // Fetch all orders and populate user info only
    const orders = await Order.find().populate("userId", "name email");

    res.status(200).json(orders);
  } catch (err) {
    console.error("Failed to fetch all orders:", err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////






const markOrderDelivered = async (req, res) => {
  const { id } = req.params;

  try {
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.isPaid = true;
    await order.save();

   const mailOptions = {
  from: `"Dr. Fazal Herbiotics" <${process.env.EMAIL_USER}>`,
  replyTo: process.env.EMAIL_USER,
  to: order.email,
  subject: "✅ Your Order Has Been Delivered!",
  text: `Hello ${order.fullName},

We’re happy to inform you that your order ${order._id} has been successfully delivered.

Order Details:
${order.products.map(item => `- ${item.name} (Quantity: ${item.quantity})`).join('\n')}

Shipping Address:
${order.address}

Thank you for shopping with us!

Best regards,
Dr. Fazal Herbiotics
`,
  html: `
    <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>Hello ${order.fullName},</h2>
      <p>
        We’re happy to inform you that your order <strong>${order._id}</strong> has been successfully delivered.
      </p>

      <h3 style="margin-top: 30px;"> Order Details</h3>
      <ul>
        ${order.products.map(item => `
          <li><strong>${item.name}</strong> — Quantity: ${item.quantity}</li>
        `).join("")}
      </ul>

      <h3> Shipping Address</h3>
      <p>${order.address}</p>

      <p>
        Thank you for shopping with us! If you have any questions or feedback,
        don’t hesitate to reach out.
      </p>

      <p>Best regards,<br />Dr. Fazal Herbiotics</p>
    </div>
  `,
};


    await transporter.sendMail(mailOptions);

    res.json({ message: "Order marked as delivered and email sent." });
  } catch (err) {
    console.error("Error in markOrderDelivered:", err);
    res.status(500).json({ message: "Server error" });
  }
};


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



// GET /api/auth/blogs
const getBlogs = async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
};

// POST /api/auth/blogs
const addBlog = async (req, res) => {
  const { title, content, author } = req.body;

  const blog = new Blog({ title, content, author });
  await blog.save();

  res.status(201).json(blog);
};

// PUT /api/auth/blogs/:id
const updateBlog = async (req, res) => {
  const { id } = req.params;

  const blog = await Blog.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true }
  );

  if (!blog) return res.status(404).json({ error: "Blog not found" });

  res.json(blog);
};

// DELETE /api/auth/blogs/:id
const deleteBlog = async (req, res) => {
  const { id } = req.params;

  const blog = await Blog.findByIdAndDelete(id);
  if (!blog) return res.status(404).json({ error: "Blog not found" });

  res.json({ message: "Blog deleted" });
};


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
module.exports = {
  registerUser,updateCartItemQuantity,removeCartItem,getProductById,getAllProducts,updateProduct,deleteProduct,getAllFeedbacks,getBlogs,addBlog,updateBlog,deleteBlog,
  loginUser,addToCart,getCart,createProduct,getBestSellerProducts,getProducts,placeCODOrder,submitFeedback,getAdminOrders,markOrderDelivered};
