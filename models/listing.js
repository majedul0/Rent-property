const mongoose = require('mongoose');
const schema = mongoose.Schema;
mongoose.connect('mongodb://127.0.0.1:27017/wonderlus');

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    image: {
        type: String,
        set: (v) => {
            return v === 'https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg' ? undefined : v;
        },
        required: true

    },
    price: Number,
    location: String,
    datePosted: { type: Date, default: Date.now }
});
const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;