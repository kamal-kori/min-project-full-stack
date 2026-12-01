const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    carName: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    year: { type: Number, required: true, min: 1886 },
    price: { type: Number, required: true, min: 0 },
    fuelType: {
      type: String,
      required: true,
      enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG', 'Other']
    },
    transmission: {
      type: String,
      required: true,
      enum: ['Manual', 'Automatic']
    },
    color: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    description: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Car', carSchema);
