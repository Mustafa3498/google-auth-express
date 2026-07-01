require("dotenv").config();

const express = require("express");
const session = require("express-session");
const passport = require("passport");

require("./config/passport");

const authRoutes = require("./routes/auth");

const app = express();

// ✅ EJS setup
app.set("view engine", "ejs");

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

// 🔥 GLOBAL USER (IMPORTANT for navbar, UI everywhere)
app.use((req, res, next) => {
    res.locals.user = req.user || null;
    next();
});

// ================= ROUTES =================

// Home (Login page)
app.get("/", (req, res) => {
    res.render("login");
});

// Register page
app.get("/register", (req, res) => {
    res.render("register");
});

// Dashboard (protected route)
app.get("/dashboard", (req, res) => {
    if (!req.user) {
        return res.redirect("/");
    }

    res.render("dashboard", {
        user: req.user
    });
});

// Google Auth routes
app.use("/auth", authRoutes);

// ================= SERVER =================
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});