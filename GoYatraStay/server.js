const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const Listing = require("./models/listing.js");
const path = require("path");


const MONGO_URL = "mongodb://127.0.0.1:27017/goyatrastay_db";


main().then(()=>{
    console.log("Connected to DB");
}).catch((err)=>{
    console.log(err);
});
async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// Index Route
app.get("/listings", async (req, res)=>{
    try {
        const allListings = await Listing.find({});
        res.render("listings/index.ejs",{allListings});
    } catch (err) {
        console.log(err);
    }
});

app.get("/",(req,res)=>{
    res.send("succes");
});

app.get("/testListing", async (req,res)=>{
    let sampleListing = new Listing({
        title: "My New Villa",
        description: "By the beach",
        price: 1200,
        location: "Calangute, Goa",
        country: "India",
    });
    await sampleListing.save();
    console.log("sample was saved");
    res.send("successful testing");
});

app.listen(port,()=>{
    console.log("my server start");
});