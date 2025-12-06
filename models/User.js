const mongoose = require('mongoose');
const bcrypt = require('bcrypt'); // পাসওয়ার্ড হ্যাশ করার জন্য

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'নাম আবশ্যক'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'ইমেল আবশ্যক'],
        unique: true, 
        trim: true,
        lowercase: true,
        match: [/.+\@.+\..+/, 'একটি বৈধ ইমেল ঠিকানা আবশ্যক'],
    },
    password: {
        type: String,
        required: [true, 'পাসওয়ার্ড আবশ্যক'],
        minlength: [6, 'পাসওয়ার্ডের দৈর্ঘ্য কমপক্ষে ৬ অক্ষর হতে হবে'],
    },
    
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    }
}, {
    timestamps: true, 
});


userSchema.pre('save', async function(next) {
    
    if (!this.isModified('password')) {
        return next();
    }

    // পাসওয়ার্ড হ্যাশ করা
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});


userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};


const User = mongoose.model('User', userSchema);

module.exports = User;