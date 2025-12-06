const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User'); // ইউজার মডেল আমদানি (নিশ্চিত করুন যে এটি models/User.js-এ আছে)

/**
 * @desc Auth Middleware যা JWT টোকেন যাচাই করে ইউজারকে অথেন্টিকেট করবে।
 * এটি রিকোয়েস্ট হেডার থেকে টোকেন নেয়, যাচাই করে এবং সফল হলে
 * ইউজারের তথ্য (req.user-এ) যুক্ত করে দেয়।
 * @access Private
 */
const protect = asyncHandler(async (req, res, next) => {
    let token;

    // 1. HTTP Authorization হেডার থেকে টোকেন চেক করা
    // টোকেনটি "Bearer <token_value>" ফরম্যাটে থাকে
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // টোকেনটি আলাদা করা
            token = req.headers.authorization.split(' ')[1];

            // 2. টোকেনটি যাচাই করা
            // process.env.JWT_SECRET আপনার .env ফাইলে থাকা আবশ্যক
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key_fallback');
            
            // 3. ডিকোড করা ID দিয়ে ইউজারকে ডেটাবেস থেকে খোঁজা
            // .select('-password') দিয়ে পাসওয়ার্ড ফিল্ডটি ছাড়া বাকি সব তথ্য আনা হয়
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                // টোকেন বৈধ, কিন্তু ডেটাবেসে ইউজার আইডি পাওয়া যায়নি
                res.status(401);
                throw new Error('অবৈধ টোকেন। ইউজার খুঁজে পাওয়া যায়নি।');
            }
            
            // সব ঠিক থাকলে পরবর্তী ফাংশনে যাওয়া (যেমন কন্ট্রোলার)
            next();

        } catch (error) {
            console.error('JWT ভেরিফিকেশন এরর:', error.message);
            res.status(401);
            throw new Error('অবৈধ টোকেন। অ্যাক্সেস অনুমোদিত নয়।');
        }
    }

    if (!token) {
        // রিকোয়েস্টের সাথে কোনো টোকেন পাঠানো হয়নি
        res.status(401);
        throw new Error('অনুমোদিত নয়, কোনো অথেন্টিকেশন টোকেন নেই।');
    }
});

module.exports = { protect };