const User = require('../models/User'); // ইউজার মডেল আমদানি
const asyncHandler = require('express-async-handler'); // অ্যাসিঙ্ক্রোনাস এরর হ্যান্ডলিং এর জন্য
const jwt = require('jsonwebtoken');
// bcrypt পাসওয়ার্ড হ্যাশ করার জন্য User মডেলে ব্যবহৃত হয়েছে

// JWT টোকেন জেনারেট করার ফাংশন
const generateToken = (id) => {
    // process.env.JWT_SECRET আপনার .env ফাইলে ডিফাইন করা আছে ধরে নিলাম
    return jwt.sign({ id }, process.env.JWT_SECRET || 'your_secret_key_fallback', {
        expiresIn: '30d', // টোকেন ৩০ দিনের জন্য বৈধ
    });
};


/**
 * @desc    নতুন ইউজার রেজিস্ট্রেশন
 * @route   POST /api/auth/register
 * @access  Public
 */
exports.registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    // 1. ইনপুট ভ্যালিডেশন
    if (!name || !email || !password) {
        res.status(400);
        throw new Error('নাম, ইমেল এবং পাসওয়ার্ড পূরণ করা আবশ্যক।');
    }

    // 2. ইউজার ইতিমধ্যে আছে কিনা চেক করা
    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('এই ইমেল দিয়ে ইতিমধ্যে একজন ইউজার রেজিস্টার করা আছে।');
    }

    // 3. ইউজার তৈরি করা (পাসওয়ার্ড স্বয়ংক্রিয়ভাবে User মডেলের pre-save hook-এ হ্যাশ হবে)
    const user = await User.create({
        name,
        email,
        password,
    });

    if (user) {
        res.status(201).json({
            message: 'রেজিস্ট্রেশন সফল হয়েছে।',
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id), // টোকেন পাঠানো হলো
        });
    } else {
        res.status(400);
        throw new Error('ইউজার ডেটা অকার্যকর।');
    }
});
