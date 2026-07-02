const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.CALLBACK_URL,
        },

        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails[0].value;

                // Check if user already exists
                let user = await User.findOne({ email });

                if (!user) {
                    // Create new Google user
                    user = await User.create({
                        name: profile.displayName,
                        email: email,
                        password: "", // Google users don't have a password
                    });
                }

                return done(null, user);

            } catch (error) {
                return done(error, null);
            }
        }
    )
);

// Save only user id in session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Get full user from database
passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});