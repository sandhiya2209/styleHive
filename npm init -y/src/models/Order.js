// src/models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderId: { type: String, unique: true },
    items: [
      {
        productId: Number,
        name:      String,
        brand:     String,
        img:       String,
        price:     Number,
        qty:       Number,
        size:      { type: String, default: 'M' },
      },
    ],
    address: {
      fullName: String,
      phone:    String,
      line1:    String,
      line2:    String,
      city:     String,
      state:    String,
      pincode:  String,
    },
    payment: {
      method:  { type: String, enum: ['upi','card','netbanking','cod'], default: 'upi' },
      status:  { type: String, enum: ['pending','paid','failed'], default: 'pending' },
    },
    delivery: {
      type:    { type: String, enum: ['standard','express','oneday'], default: 'standard' },
      fee:     { type: Number, default: 0 },
      eta:     String,
    },
    bill: {
      mrp:         Number,
      discount:    Number,
      couponCode:  String,
      couponAmt:   { type: Number, default: 0 },
      subtotal:    Number,
      deliveryFee: Number,
      gst:         Number,
      codFee:      { type: Number, default: 0 },
      total:       Number,
      saving:      Number,
    },
    status: {
      type: String,
      enum: ['placed','processing','shipped','out_for_delivery','delivered','cancelled','returned'],
      default: 'placed',
    },
    timeline: [
      {
        status:    String,
        message:   String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// Auto-generate orderId before saving
orderSchema.pre('save', function (next) {
  if (!this.orderId) {
    this.orderId = 'SH-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    this.timeline.push({ status: 'placed', message: 'Order placed successfully' });
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
