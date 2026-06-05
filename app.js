
if(process.env.NODE_ENV != "production"){require('dotenv').config();}
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Listing = require('./models/listing.js');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const { error } = require('console');
const wrapAsync = require('./utils/wrapAsync.js');  
const ExpressError = require('./utils/ExpressError.js');
const { listingSchema ,reviewSchema } = require('./schema.js');
const passport=require('passport');
const LocalStrategy=require('passport-local');

const User=require('./models/user.js');

const user=require("./routes/user.js");

// const mongo_URL="mongodb://127.0.0.1:27017/wanderlust";
const dbUrl= process.env.ATLASDB_URL 

const session=require('express-session');
const MongoStore=require('connect-mongo').default;

const flash = require('connect-flash');

main().then(()=>console.log("connected to mongoDB")).catch(err=>console.log(err));
async function main(){
    await mongoose.connect(dbUrl);
}
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));
const listingRoutes=require("./routes/listing.js");
const reviewRoutes=require("./routes/review.js");

const Store= MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret: process.env.SECRET,
    },
    touchAfter:24*3600,
});
const sessionOption={
    store:Store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
    },
};


app.use(session(sessionOption));
app.use(flash());
 
app.use(passport.initialize()); 
app.use(passport.session()); 
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());//save user info to session cookie
passport.deserializeUser(User.deserializeUser());//Retrieve full user profile from database


app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currentUser=req.user;
    
    next();
})
app.use("/",user);
//  app.get("/demo",async(req,res)=>{
//     let fakeUser=new User({
//         email:"demo@example.com",
//         username:"demo-student",
//     });
//   let registeredUser= await User.register(fakeUser,"hello123");
//   res.send(registeredUser);
//  })

app.use("/listings",listingRoutes);
app.use("/listings/:id/reviews",reviewRoutes); 

app.use((req,res,next)=>{
    next(new ExpressError(404,"Page Not Found"));
});


app.use((err, req, res, next)=>{
    let{statusCode=500,message="Something went wrong"}=err;
   if(res.headersSent){
        return next(err);
    }

    res.status(statusCode).render(
        "listing/error.ejs",
        { error: err }
    );

});
app.listen(8080,()=>{
    console.log("server is listening on port 8080");
});