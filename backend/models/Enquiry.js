// Enquiry Model
// Defines the schema for workshop registration enquiries in MongoDB

const mongoose = require('mongoose');

/**
 * Enquiry Schema
 * Stores workshop registration information with timestamps
 */
const enquirySchema = new mongoose.Schema(
  {
    // Full name of the person registering
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },

    // Email address for communication
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },

    // Phone number for contact (10 digits)
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^[0-9]{10}$/, 'Phone must be exactly 10 digits'],
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

/**
 * Create and export the Enquiry model
 * This model represents a collection named "enquiries" in MongoDB
 */
const Enquiry = mongoose.model('Enquiry', enquirySchema);

module.exports = Enquiry;
