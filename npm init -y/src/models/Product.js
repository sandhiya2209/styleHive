// src/models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    brand:    { type: String, required: true, trim: true },
    name:     { type: String, required: true, trim: true },
    price:    { type: Number, required: true },   // selling price
    old:      { type: Number, required: true },   // original MRP
    colors:   { type: [String], default: [] },
    sizes:    { type: [String], default: [] },
    rating:   { type: Number, default: 4.0, min: 1, max: 5 },
    reviews:  { type: Number, default: 0 },
    badge:    { type: String, enum: ['new','sale','trending','bestseller',''], default: '' },
    img:      { type: String, default: '' },
    category: { type: String, default: 'clothing' },
    inStock:  { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
