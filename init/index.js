
const mongoose = require('mongoose');
const initData=require("./data.js");
const Listing = require('../models/listing.js');

const mongo_URL="mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>console.log("connected to mongoDB")).catch(err=>console.log(err));
async function main(){
    await mongoose.connect(mongo_URL);
}
const initDB = async()=>{

    await Listing.deleteMany({});

    let updatedData = initData.data.map((obj)=>({
        ...obj,
        owner:new mongoose.Types.ObjectId(
        "6a11a550c026e1fdb182de74")
    }));

    await Listing.insertMany(updatedData);

    console.log("DB is initialized");
};
initDB();