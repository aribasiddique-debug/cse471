// routes/booking.routes.js

const express = require('express');
const router = express.Router();
const connection = require('../config/db'); // আপনার ডেটাবেস কানেকশন পাথ
const authMiddleware = require('../middleware/auth.middleware'); // আপনার JWT অথেন্টিকেশন মিডলওয়্যার পাথ

// একটি নতুন বুকিং তৈরি করার জন্য POST API
router.post('/create', authMiddleware, async (req, res) => {
    const { doctor_id, start_time, end_time, cost } = req.body;
    const customer_id = req.user.user_id; // authMiddleware থেকে প্রাপ্ত ইউজারের আইডি

    // ইনপুট ভ্যালিডেশন
    if (!doctor_id || !start_time || !end_time || !cost) {
        return res.status(400).json({ message: 'Missing required booking information.' });
    }

    try {
        const query = `
            INSERT INTO Booking (start_time, end_time, cost, doctor_id, customer_id)
            VALUES (?, ?, ?, ?, ?)
        `;
        await connection.query(query, [start_time, end_time, cost, doctor_id, customer_id]);
        res.status(201).json({ message: 'Booking created successfully.' });
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ message: 'Server error.', error: error.message });
    }
});

// একজন ইউজারের সব বুকিং দেখার জন্য GET API
router.get('/mybookings', authMiddleware, async (req, res) => {
    const customer_id = req.user.user_id;

    try {
        const query = `
            SELECT b.*, u.first_name AS doctor_first_name, u.last_name AS doctor_last_name
            FROM Booking b
            JOIN app_user u ON b.doctor_id = u.user_id
            WHERE b.customer_id = ?
        `;
        const [bookings] = await connection.query(query, [customer_id]);
        res.status(200).json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ message: 'Server error.', error: error.message });
    }
});

module.exports = router;