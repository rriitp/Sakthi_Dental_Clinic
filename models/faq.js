const mongoose = require("mongoose");

const faqSchema = new mongoose.Schema({
  number: {
    type: String,
  },

  question: {
    type: String,
    required: true,
    trim: true,
  },

  answer: {
    type: String,
    required: true,
    trim: true,
  },
});

const Faq = mongoose.model("Faq", faqSchema);

module.exports = Faq;