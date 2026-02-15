const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a room name'],
      trim: true,
    },
    capacity: {
      type: Number,
      required: [true, 'Please provide room capacity'],
      min: 1,
    },
    location: {
      type: String,
      required: [true, 'Please provide room location'],
      trim: true,
    },
    amenities: {
      hasProjector: Boolean,
      hasWhiteboard: Boolean,
      hasAC: Boolean,
      hasWifi: Boolean,
      hasLaptopCharger: Boolean,
    },
    pricePerHour: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);
