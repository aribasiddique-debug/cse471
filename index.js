const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config(); 


const connectDB = require('./config/db'); 

connectDB(); 

const PORT = process.env.PORT || 1927; 


const authRoutes = require('./routes/auth.routes');    
const packageRoutes = require('./routes/package.routes'); 
const bookingRoutes = require('./routes/booking.routes');   
const { notFound, errorHandler } = require('./middleware/error.middleware');



app.use(cors()); 
app.use(express.json());



app.get("/", (req, res) => res.send("Welcome to the Travel & Tourism API"));



app.use('/api/auth', authRoutes);     
app.use('/api/packages', packageRoutes); 
app.use('/api/bookings', bookingRoutes); 