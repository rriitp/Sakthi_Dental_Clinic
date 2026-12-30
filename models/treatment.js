const mongoose = require("mongoose");

const treatmentSchema = new mongoose.Schema({
  number: {
    type: String,
  },

  id: {
    type: String,
    required: true,
    unique: true,
  },

  category: {
    type: String,
    required: true,
  },

  title: {
    type: String,
    required: true,
  },

  icon: {
    type: String,
  },

  tone: {
    type: String,
  },

  summary: {
    type: String,
  },

  extraDescription: {
    type: String,
  },
});

const Treatment = mongoose.model("Treatment", treatmentSchema);

// Get all treatments
Treatment.findAll = function () {
  return this.find({});
};

// Get treatments by category
Treatment.findByCategory = function (category) {
  if (!category || category === "All") {
    return this.find({});
  }

  return this.find({ category: category });
};

// Get treatment by ID
Treatment.findById = function (id) {
  return this.findOne({ id: id });
};

// Get all categories
Treatment.getCategories = function () {
  return [
    "All",
    "General Dentistry",
    "Cosmetic Dentistry",
    "Restorative Dentistry",
    "Orthodontics",
    "Specialized Treatments",
  ];
};

module.exports = Treatment;