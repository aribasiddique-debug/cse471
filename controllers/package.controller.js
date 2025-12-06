const mongoose = require('mongoose');

// Define the Schema for the Travel Package
const packageSchema = new mongoose.Schema({
    // Search Criteria Fields
    name: {
        type: String,
        required: [true, 'Package name is required.'],
        trim: true,
    },
    destination: {
        type: String,
        required: [true, 'Destination is required.'],
        trim: true,
    },
    basePrice: { // Used as base_price in SQL version
        type: Number,
        required: [true, 'Base price is required.'],
    },
    type: {
        type: String,
        enum: ['Adventure', 'Luxury', 'Relaxation', 'Cultural', 'Honeymoon', 'Family'],
        required: true,
    },
    startDate: { // Used as start_date in SQL version
        type: Date,
        required: true,
    },
    durationDays: { // Used as duration_days in SQL version
        type: Number,
        required: true,
    },
    
    // Detail View Fields
    itinerary: { // Detailed daily plan
        type: String, 
        required: true,
    },
    pricingBreakdown: { // JSON field for detailed cost
        type: String, 
        default: '{}'
    },
    photoUrl: {
        type: String, 
        default: 'https://placehold.co/600x400'
    },

}, {
    timestamps: true, // Adds createdAt and updatedAt timestamps
});

// Rename Mongoose field to match the camelCase used in the controller
packageSchema.virtual('id').get(function() {
    return this._id.toHexString();
});

const Package = mongoose.model('Package', packageSchema);

module.exports = Package;