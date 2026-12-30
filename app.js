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
    doctors: fallbackDoctors,
    treatments: fallbackTreatments,
    faqs: fallbackFaqs,
} = require("./init/data");

// MongoDB Connection (supports Render / Vercel / MongoDB Atlas via MONGO_URL env var)
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/sakthiDental";
const HAS_CLOUD_DB = Boolean(process.env.MONGO_URL);
const IS_CLOUD = Boolean(process.env.VERCEL || process.env.RENDER || process.env.NODE_ENV === "production");

let dbPromise = null;
function connectDB() {
    if (IS_CLOUD && !HAS_CLOUD_DB) {
        return Promise.resolve(null);
    }
    if (mongoose.connection.readyState === 1) {
        return Promise.resolve(mongoose.connection);
    }
    if (!dbPromise) {
        dbPromise = mongoose
            .connect(MONGO_URL, { serverSelectionTimeoutMS: 5000 })
            .then((conn) => {
                console.log("connected to DB");
                return conn;
            })
            .catch((err) => {
                dbPromise = null;
                throw err;
            });
    }
    return dbPromise;
}

if (require.main === module) {
    connectDB().catch((err) => {
        console.error("MongoDB connection error:", err);
    });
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

// Attach MongoDB when available; read routes gracefully fall back to seed data if unavailable
async function ensureDB(req, res, next) {
    try {
        await connectDB();
    } catch (err) {
        console.warn("MongoDB unavailable, using fallback data:", err.message);
    }
    next();
}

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
app.get("/about", ensureDB, async (req, res) => {
    let doctors = fallbackDoctors;
    if (mongoose.connection.readyState === 1) {
        const dbDoctors = await Doctor.find({});
        if (dbDoctors.length > 0) doctors = dbDoctors;
    }

    res.render("pages/about", {
        activePage: "about",
        pageTitle: "About Us | Sakthi Dental Clinic",
        doctors,
    });
});

// Treatments Route
app.get("/treatments", ensureDB, async (req, res) => {
    let treatments = fallbackTreatments;
    if (mongoose.connection.readyState === 1) {
        const dbTreatments = await Treatment.find({});
        if (dbTreatments.length > 0) treatments = dbTreatments;
    }

    const categories = Treatment.getCategories();

    res.render("pages/treatments", {
        activePage: "treatments",
        pageTitle: "Dental Treatments | Sakthi Dental Clinic",
        treatments,
        categories,
    });
});

// FAQ Route
app.get("/faq", ensureDB, async (req, res) => {
    let faqs = fallbackFaqs;
    if (mongoose.connection.readyState === 1) {
        const dbFaqs = await Faq.find({});
        if (dbFaqs.length > 0) faqs = dbFaqs;
    }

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
app.post("/appointments", ensureDB, async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            ok: false,
            message: "Database not configured. Please call the clinic directly.",
        });
    }

    const newAppointment = new Appointment(req.body);
    await newAppointment.save();

    res.redirect("/");
});

// Contact Create Route
app.post("/contact", ensureDB, async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            ok: false,
            message: "Database not configured. Please email or call the clinic directly.",
        });
    }

    const newContact = new Contact(req.body);
    await newContact.save();

    res.redirect("/");
});

// Basic Error Handler
app.use((err, req, res, next) => {
    console.error("Server error:", err);
    res.status(500).send("Something went wrong. Please try again later.");
});

// Server (local execution only; Vercel imports the exported Express app)
const PORT = process.env.PORT || 8080;
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`server is listening to port ${PORT}`);
    });
}

module.exports = app;