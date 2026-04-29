const mongoose = require('mongoose');

const dbconnect = async () => {
    const mongoURL = 'mongodb://localhost:27017/';
    try {
        await mongoose.connect(mongoURL);
        console.log('Database connected successfully');
    } catch (error) { 
        console.error('Database connection failed:', error); }
};

module.exports = dbconnect;
