const mongoose = require('mongoose');
const constants = require('../config/constants');

const productSchema = new mongoose.Schema(
  {
    productCode: {
      type: String,
      required: true,
      unique: true,
    },
    productName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    description: String,
    sku: {
      type: String,
      required: true,
      unique: true,
    },
    unitOfMeasure: String,
    costPrice: {
      type: Number,
      required: true,
    },
    sellingPrice: {
      type: Number,
      required: true,
    },
    reorderLevel: Number,
    quantity: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: Object.values(constants.INVENTORY_STATUS),
      default: constants.INVENTORY_STATUS.IN_STOCK,
    },
    warehouse: [
      {
        warehouseId: String,
        location: String,
        quantity: Number,
      },
    ],
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Supplier',
    },
    tax: Number,
    barcode: String,
    images: [String],
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

productSchema.index({ productCode: 1, category: 1 });

module.exports = mongoose.model('Product', productSchema);
