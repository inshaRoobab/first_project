const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const{saveRedirectUrl} = require("../middleware.js");
const userController = require("../controller/user.js")
// SIGNUP PAGE
router.get("/signup",(req,res)=>{
 
    res.render("users/signup.ejs");

});


// SIGNUP
router.post("/signup",wrapAsync(userController.signup));


// LOGIN PAGE
router.get("/login",userController.renderLogin);


// LOGIN
router.post(
    "/login",
     saveRedirectUrl,
    passport.authenticate("local",{
        failureRedirect:"/login",
        failureFlash:true
    }),

    userController.login
);
router.get("/logout",userController.logout);
module.exports = router;