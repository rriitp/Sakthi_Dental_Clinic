const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  number: {
    type: String,
  },

  initials: {
    type: String,
  },

  name: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    required: true,
  },
});

const Doctor = mongoose.model("Doctor", doctorSchema);

module.exports = Doctor;