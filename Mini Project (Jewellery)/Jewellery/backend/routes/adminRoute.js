import express from "express";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
import adminModel from "../models/adminModel.js";
import orderModel from "../models/orderModel.js";
import jewelleryModel from "../models/jewelleryModel.js";

const adminRouter = express.Router();

// Dashboard Summary: Total Orders, Products, Subcategories, Revenue
adminRouter.get("/dashboard-summary", async (req, res) => {
  try {
    const totalOrders = await orderModel.countDocuments();
    const totalProducts = await jewelleryModel.countDocuments();

    const totalRevenueAgg = await orderModel.aggregate([
      { $group: { _id: null, revenue: { $sum: "$amount" } } },
    ]);
    const revenue = totalRevenueAgg[0]?.revenue || 0;

    const subcategories = await jewelleryModel.distinct("category");

    // Count per subcategory
    const subcategoryCounts = {};
    for (const cat of subcategories) {
      subcategoryCounts[cat] = await jewelleryModel.countDocuments({ category: cat });
    }

    // ✅ Prepare map of all jewellery products
    const allProducts = await jewelleryModel.find();
    const productMap = new Map();
    allProducts.forEach((product) => {
      productMap.set(product._id.toString(), product);
    });

    // ✅ Calculate sales per subcategory manually
    const orders = await orderModel.find();
    const subcategorySales = {};

    for (const order of orders) {
      for (const item of order.items) {
        const product = productMap.get(item._id?.toString());
        if (product && product.category) {
          const amount = product.price * (item.quantity || 1);
          subcategorySales[product.category] = (subcategorySales[product.category] || 0) + amount;
        }
      }
    }

    res.json({
      totalOrders,
      totalProducts,
      totalSubcategories: subcategories.length,
      revenue,
      subcategories,
      subcategoryCounts,
      subcategorySales, // ✅ Used for sales chart
    });

  } catch (err) {
    console.error("Dashboard Summary Error:", err);
    res.status(500).json({ error: err.message });
  }
});



// Products count in a specific subcategory
adminRouter.get("/subcategory-count/:name", async (req, res) => {
  try {
    const subcategory = req.params.name;
    const count = await jewelleryModel.countDocuments({ category: subcategory });
    res.json({ subcategory, count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


adminRouter.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  try {
    const existing = await adminModel.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: "Admin already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = await adminModel.create({ email, password: hashedPassword });

    const token = jwt.sign({ id: newAdmin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ success: true, token, email: newAdmin.email });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 🔐 Login for Existing Admin
adminRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await adminModel.findOne({ email });
    if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ success: true, token, email: admin.email });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});



export default adminRouter;
