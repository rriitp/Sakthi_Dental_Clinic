const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
  },

  phone: {
    type: String,
    required: true,
    trim: true,
    maxlength: 30,
  },

  preferredDate: {
    type: String,
    maxlength: 20,
  },

  treatment: {
    type: String,
    default: "General Dental Consultation",
    maxlength: 120,
  },

  notes: {
    type: String,
    trim: true,
    maxlength: 600,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

module.exports = Appointment;