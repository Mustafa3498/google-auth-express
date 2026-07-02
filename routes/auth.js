const express = require("express");
const passport = require("passport");
const { register, login } = require('../controllers/authController.js');

const router = express.Router();

router.get("/google",

passport.authenticate("google", {
    scope: ["profile", "email"]
})

);

router.post('/register', register);
router.post('/login', login);

// router.post('/register', async (req, res) => {


//     try {
        
//     } catch (error) {

//     }


// });

router.get("/google/callback",

passport.authenticate("google", {
    failureRedirect: "/"
}),

(req, res) => {

    res.redirect("/dashboard");

}

);

router.get("/logout", (req, res) => {

    req.logout(() => {

        res.redirect("/");

    });

});

module.exports = router;