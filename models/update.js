
// updateCategory.js

const mongoose = require("mongoose");
const Listing = require("./listing");

mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

async function updateData() {
    await Listing.updateMany(
        {},
        { category: "Trending" }
    );

    console.log("All listings updated");
    mongoose.connection.close();
}

updateData();