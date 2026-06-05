const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

const { listingSchema, reviewSchema } = require("../schema.js");

const { isLoggedIn,isOwner, validateListing} = require("../middleware.js");
 const listingController = require("../controller/listing.js");
 const multer  = require('multer');
 const {storage}= require("../cloudConfig.js");
 const upload=multer({ storage});



// INDEX ROUTE
router.get("/",
wrapAsync(listingController.index));


// NEW ROUTE
router.get("/new",isLoggedIn,listingController.renderNewForm);


// CREATE ROUTE
router.post("/",
    isLoggedIn,
    
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.createListing));

    router.get("/filter/:category",async(req,res)=>{
        let {category}=req.params;
        

        let listings=await Listing.find({
            category:{ $regex: new RegExp(`^${category}$`, "i") } 
        });
        
        res.render("listing/index.ejs",{listings});
    });
    


// EDIT ROUTE
router.get("/:id/edit",isLoggedIn,
isOwner,
wrapAsync(listingController.renderEditForm));


// UPDATE ROUTE
router.put("/:id",isLoggedIn,isOwner,
upload.single('listing[image]'),
validateListing,

wrapAsync(listingController.updateListing));


// DELETE ROUTE
router.delete("/:id",isLoggedIn,isOwner,

wrapAsync(listingController.deleteListing));


// SHOW ROUTE
router.get("/:id",

wrapAsync(listingController.showListing));



module.exports = router;