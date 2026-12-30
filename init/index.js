// Sakthi Dental Clinic — Database Seeder

const mongoose = require("mongoose");

const Doctor = require("../models/doctor");
const Treatment = require("../models/treatment");
const Faq = require("../models/faq");

const {
    doctors,
    treatments,
    faqs,
} = require("./data");

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/sakthiDental";

async function initDB() {
    await mongoose.connect(MONGO_URL);

    console.log("Connected to MongoDB");

    await Doctor.deleteMany({});
    await Treatment.deleteMany({});
    await Faq.deleteMany({});

    await Doctor.insertMany(doctors);
    await Treatment.insertMany(treatments);
    await Faq.insertMany(faqs);

    console.log("Database seeded successfully!");

    console.log({
        doctors: await Doctor.countDocuments(),
        treatments: await Treatment.countDocuments(),
        faqs: await Faq.countDocuments(),
    });

    await mongoose.connection.close();
}

if (require.main === module) {
    initDB().catch(async (err) => {
        console.error(err);
        await mongoose.connection.close();
        process.exitCode = 1;
    });
}

module.exports = initDB;