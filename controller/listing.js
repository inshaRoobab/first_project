
const Listing = require("../models/listing");
const axios = require("axios");

module.exports.index=async(req,res)=>{
    let listings = await Listing.find({});

    res.render("listing/index.ejs",{ listings });
};

module.exports.renderNewForm=(req,res)=>{

    res.render("listing/new.ejs");
};
module.exports.showListing=async(req,res)=>{

    let { id } = req.params;

    let listing = await Listing.findById(id)
        .populate({"path": "reviews",populate:{
            path:"author",
        },
    }).populate("owner");
      console.log(listing.geometry); 


    if(!listing){

        req.flash(
            "error",
            "Listing you requested does not exist"
        );

        return res.redirect("/listings");
    }
    console.log(listing);

    res.render(
        "listing/show.ejs",
        { listing }
    );

};

module.exports.createListing=async(req,res)=>{
    let url=req.file.path;
    let filename=req.file.filename;
        let listingData = req.body.listing;
        const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
            params: {
                q: listingData.location,
                format: "jsonv2",
                limit: 1
            },
            headers: {
                "User-Agent": "wanderlust-app"
            }
        }
    );

    const geoData = response.data[0];
     

    let newListing = new Listing({

        title: listingData.title,

        description: listingData.description,

        location: listingData.location,

        country: listingData.country,

        price: listingData.price,
        category: listingData.category,



    });
    newListing.owner=req.user._id;
    newListing.image={url,filename}
    newListing.geometry = {
        type: "Point",
        coordinates: [
            parseFloat(geoData.lon),
            parseFloat(geoData.lat)
        ]
    };


    await newListing.save();

    req.flash(
        "success",
        "New Listing Created!"
    );

    res.redirect("/listings");

};
module.exports.renderEditForm=async(req,res)=>{

    let { id } = req.params;

    let listing = await Listing.findById(id);

    if(!listing){

        req.flash(
            "error",
            "Listing you requested does not exist"
        );

        return res.redirect("/listings");
    }
    let originalImage=listing.image.url;
    originalImage=originalImage.replace("/upload","/upload/h_300,w_250");

    res.render("listing/edit.ejs",{ listing ,originalImage});

};

module.exports.updateListing=async(req,res)=>{

    let { id } = req.params;

    await Listing.findByIdAndUpdate(
        id,
        req.body.listing
    );
    if(typeof req.file !== "undefined" ){
    let url=req.file.path;
    let filename=req.file.filename;
    Listing.image={url,filename}
    await listing.save();
    }
    req.flash(
        "success",
        "Listing Updated!"
    );

    res.redirect(`/listings/${id}`);

};
module.exports.deleteListing=async(req,res)=>{

    let { id } = req.params;

    await Listing.findByIdAndDelete(id);

    req.flash(
        "success",
        "Listing Deleted!"
    );

    res.redirect("/listings");

};
