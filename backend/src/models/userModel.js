const mongoose=require("mongoose");




const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
 
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user' 
  }
}, { timestamps: true });




//////////////////////////////////////////////////////////////

const cartItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  image: {
    type: String, // or 'img' if you're consistent with frontend
    required: true,
  },
  quantity: {
    type: Number,
    default: 1,
    min: 1,
  },
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  items: [cartItemSchema],
});
//////////////////////////////////////////////////////////////////////////
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
    trim: true
  },
  price: {
    type: Number,
    required: [true, "Product price is required"],
    min: [0, "Price must be a positive number"]
  },
  description: {
    type: String,
    default: ""
  },
   category: {
    type: String,
    default: ""
  },
  image: {
    type: String,
    required: [true, "Product image URL is required"] // Cloudinary URL
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  products: [
    {
      productId: String,
      name: String,
      quantity: Number,
    },
  ],
  total: { type: Number, required: true },
  paymentMethod: {
    type: String,
    enum: ["cod", "easypaisa", "jazzcash"],
    required: true,
  },
  isPaid: { type: Boolean, default: false },
  paymentDetails: { type: Object }, // for storing transaction ref, etc.
}, { timestamps: true });

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const feedbackSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    name: {
      type: String,
      required: true
    },
    photoUrl: {
      type: String,
      required: true
    },
    text: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: "Admin" },
    date: { type: Date, default: Date.now },
  },
  { collection: "blogs" }
);

const Blog= mongoose.model("Blog", blogSchema);
const Product = mongoose.model("Product", productSchema);
const User = mongoose.model("User", userSchema);
const Cart = mongoose.model("Cart", cartSchema);
const Order= mongoose.model("Order",orderSchema);
const Feedback= mongoose.model("Feedback",feedbackSchema);

module.exports = {User,Cart,Product,Order,Feedback,Blog};