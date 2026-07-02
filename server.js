require("dotenv").config();

const express = require("express");
const session = require("express-session");
const passport = require("passport");

const connectDB = require("./config/db");
require("./config/passport");

const authRoutes = require("./routes/auth");

const app = express();

// ✅ Connect MongoDB
connectDB();

// ✅ EJS setup
app.set("view engine", "ejs");

// ✅ Parse Form Data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ✅ Static files
app.use(express.static("public"));

// ✅ Session setup
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
    })
);

// ✅ Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// ✅ Global user
app.use((req, res, next) => {
    res.locals.user = req.user || null;
    next();
});

// ================= ROUTES =================

// Home (Login)
app.get("/", (req, res) => {
    res.render("login");
});

// Register Page
app.get("/register", (req, res) => {
    res.render("register");
});

// Dashboard
app.get("/dashboard", (req, res) => {

    if (!req.user) {
        return res.redirect("/");
    }

    res.render("dashboard", {
        user: req.user,
    });

});

// Auth Routes
app.use("/auth", authRoutes);

// ================= SERVER =================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});