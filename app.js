const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const ejsMate = require("ejs-mate");

// Models
const Doctor = require("./models/doctor");
const Treatment = require("./models/treatment");
const Faq = require("./models/faq");
const Appointment = require("./models/appointment");
const Contact = require("./models/contact");

// Static Data
const {
    clinicInfo,
    whyChoosePillars,
    homeCoreServices,
    testimonials,
    facilities,
} = require("./init/data");

// MongoDB Connection
const MONGO_URL = "mongodb://127.0.0.1:27017/sakthiDental";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

// EJS Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Global Template Data
app.use((req, res, next) => {
    res.locals.clinicInfo = clinicInfo;
    next();
});

// app.get("/", (req, res) => {
//     res.send("Hi, I am root");
// });

// Root Route
app.get("/", (req, res) => {
    res.render("pages/index", {
        activePage: "home",
        pageTitle: "Sakthi Dental Clinic | Specialized Dental Care",
        whyChoosePillars,
        homeCoreServices,
        testimonials,
        facilities,
    });
});

// About Route
app.get("/about", async (req, res) => {
    const doctors = await Doctor.find({});
    
    res.render("pages/about", {
        activePage: "about",
        pageTitle: "About Us | Sakthi Dental Clinic",
        doctors,
    });
});

// Treatments Route
app.get("/treatments", async (req, res) => {
    const treatments = await Treatment.find({});

    const categories = Treatment.getCategories();

    res.render("pages/treatments", {
        activePage: "treatments",
        pageTitle: "Dental Treatments | Sakthi Dental Clinic",
        treatments,
        categories,
    });
});

// FAQ Route
app.get("/faq", async (req, res) => {
    const faqs = await Faq.find({});

    res.render("pages/faq", {
        activePage: "faq",
        pageTitle: "FAQs | Sakthi Dental Clinic",
        faqs,
    });
});

// Contact Route
app.get("/contact", (req, res) => {
    res.render("pages/contact", {
        activePage: "contact",
        pageTitle: "Contact Us | Sakthi Dental Clinic",
    });
});

// Privacy Route
app.get("/privacy", (req, res) => {
    res.render("pages/privacy", {
        activePage: "privacy",
        pageTitle: "Privacy Policy | Sakthi Dental Clinic",
    });
});

// Appointment Create Route
app.post("/appointments", async (req, res) => {
    const newAppointment = new Appointment(req.body);

    await newAppointment.save();

    res.redirect("/");
});

// Contact Create Route
app.post("/contact", async (req, res) => {
    const newContact = new Contact(req.body);

    await newContact.save();

    res.redirect("/");
});

// Server
app.listen(8080, () => {
    console.log("server is listening to port 8080");
});