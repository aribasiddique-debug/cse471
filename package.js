// models/Package.js (Your Mongoose Model File)

const mongoose = require('mongoose');

const PackageSchema = new mongoose.Schema({
    // --- Required Search Criteria Fields ---
    name: {
        type: String,
        required: true,
        trim: true
    },
    destination: {
        type: String,
        required: true,
        // Will be used for destination search
        index: true 
    },
    type: {
        type: String,
        required: true,
        enum: ['Adventure', 'Luxury', 'Relaxation', 'Cultural', 'Honeymoon'],
        // Will be used for type search
        index: true 
    },
    startDate: {
        type: Date,
        required: true,
        // Will be used for date range search
        index: true 
    },
    endDate: {
        type: Date,
        required: true
    },
    durationDays: {
        type: Number,
        required: true
    },
    
    // --- Pricing and View Fields ---
    basePrice: {
        type: Number,
        required: true,
        // Will be used for price range search
        index: true 
    },
    pricingBreakdown: {
        // Detailed structure for viewing the price components (e.g., flight, hotel, activities)
        type: [{
            item: String,
            cost: Number
        }],
        required: true
    },
    
    // --- Detailed Itinerary and Gallery Fields ---
    itinerary: {
        // A list of daily activities/stops
        type: [{
            day: Number,
            title: String,
            description: String,
            location: String,
        }],
        required: true
    },
    photoGallery: {
        // An array of URLs/paths to the package images
        type: [String],
        default: []
    },
    
    // --- Other Metadata ---
    description: {
        type: String,
        required: true
    },
    inclusions: [String], // What is included (e.g., meals, transfers)
    exclusions: [String], // What is not included
    
    // Timestamps for tracking creation/update time
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Package', PackageSchema);