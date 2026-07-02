const User = require("../models/User");
const bcrypt = require("bcryptjs");

// ================= REGISTER =================
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("User already exists!");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user
        const user = new User({
            name,
            email,
            password: hashedPassword,
        });

        await user.save();

return res.render("login", {
    success: "You have registered successfully. Please login."
});

    } catch (error) {
        console.log(error);
        res.send("Registration failed!");
    }
};

// ================= LOGIN =================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User not found!");
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.send("Incorrect password!");
        }

        // Login user using Passport
        req.login(user, (err) => {
            if (err) {
                return res.send("Login failed!");
            }

            res.redirect("/dashboard");
        });

    } catch (error) {
        console.log(error);
        res.send("Something went wrong!");
    }
};

module.exports = {
    register,
    login,
};