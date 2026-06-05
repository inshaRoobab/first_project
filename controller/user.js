const User = require("../models/user.js");
module.exports.signup = async(req,res,next)=>{

    try{

        let { email, username, password } = req.body;

        const newUser = new User({
            email,
            username
        });

        const registeredUser = await User.register(newUser,password);
        req.login(registeredUser,(err)=>{
            if(err){
            return next(err);
        }
        req.flash("success","Welcome to Wanderlust!");
        res.redirect("/listings");  
    });
        }catch(err){

        req.flash("error",err.message);

        return res.redirect("/signup");
    }

}
module.exports.renderLogin=(req,res)=>{

    res.render("users/login.ejs");

}
module.exports.login=(req,res)=>{

        req.flash(
            "success",
            "Logged in successfully!"
        );

        return res.redirect(res.locals.redirectUrl||"/listings" );
    }
    module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","logged out!");
        res.redirect("/listings");  
    });
}