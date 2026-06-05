const express = require("express");
const router = express.Router({ mergeParams: true });

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

const wrapAsync = require("../utils/wrapAsync.js");
const{isLoggedIn,isReviewOwner} = require("../middleware.js");
const reviewController=require("../controller/review.js");
const review=require("../models/review.js");
//post Review Route
router.post("/", 
    isLoggedIn,
    wrapAsync(reviewController.createReview));


router.delete("/:reviewId", isLoggedIn,isReviewOwner, wrapAsync(reviewController.destroyReview));

module.exports = router;