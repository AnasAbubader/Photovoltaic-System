const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    amount: { type: Number, default: 0 },
    image: { type: mongoose.Schema.Types.Mixed, default: null },
    stock: { type: Number, default: 0 },
    category: { type: String, trim: true, default: "" },
    productdetails: { type: String, trim: true, default: "" },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
    tilt: { type: Number, required: true },
    powerpeak: { type: Number, default: 0 },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: "" },
    products: { type: [productSchema], default: [] },
    createdAt: { type: Date, default: Date.now },
    status: { type: String, trim: true, default: "active" },
  },
  { _id: false }
);

module.exports = { projectSchema, productSchema };
