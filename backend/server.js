
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/forest', require('./routes/forest'));
app.use('/api/weather', require('./routes/weather'));
app.use('/api/gee', require('./routes/gee'));

// MongoDB connection (optional)
if (process.env.MONGODB_URI && process.env.MONGODB_URI !== 'mongodb://localhost:27017/ecowatch') {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.log('Running with mock data (MongoDB not configured)');
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});