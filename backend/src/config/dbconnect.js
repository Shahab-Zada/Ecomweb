const mongoose = require('mongoose');

const dbconnect = async () => {
    const mongoURL = 'mongodb+srv://shahabzada302_db_user:GLxP7raYa7saT7M7@cluster0.fjl8qqx.mongodb.net/Database';
    try {
        await mongoose.connect(mongoURL);
        console.log('Database connected successfully');
    } catch (error) { 
        console.error('Database connection failed:', error); }
};

module.exports = dbconnect;
