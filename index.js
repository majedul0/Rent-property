const express = require('express');
const mongoose = require('mongoose');
const Listing = require('./models/listing');



const port = process.env.PORT || 3000;
const app = express();
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});

mongoose.connect('mongodb://127.0.0.1:27017/wonderlus');
app.get("/testlistings",async (req,res)=>{
    let sampleListings = new Listing({
        title: "Sample Listing",
        description: "This is a sample listing for testing purposes.",
        image: "https://cdn.pixabay.com/photo/2017/09/28/12/53/car-2793245_1280.jpg",
        price: 100,
        location: "Sample Location"
    });
    await sampleListings.save()
    console.log("Sample listing saved to database");
    res.send("Sample listing created and saved to database");
});
