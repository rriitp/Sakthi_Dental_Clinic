const Contact = require("../models/contact");

module.exports.submitContact = async (req, res, next) => {
  try {
    const newContact = await Contact.create(req.body);

    console.log("New contact inquiry saved:", newContact._id);

    res.redirect("/");
  } catch (err) {
    next(err);
  }
};