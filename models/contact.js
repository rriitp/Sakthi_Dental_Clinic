const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
  },

  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },

  phone: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: function (value) {
        const cleanPhone = value.replace(/[\s\-()]/g, "");
        return /^\+?\d{8,15}$/.test(cleanPhone);
      },
      message: "Invalid phone number.",
    },
  },

  message: {
    type: String,
    trim: true,
    maxlength: 1200,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;