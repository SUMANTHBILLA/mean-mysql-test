require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { initMongo } = require('./config/mongoose');
const { sequelize, testSequelizeConnection } = require('./config/sequelize');

const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const orderRoutes = require('./routes/order.routes');
const weatherRoutes = require('./routes/weather.routes');

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/weather', weatherRoutes);

const PORT = process.env.PORT || 4000;

async function start() {
    try {
        // init MongoDB
        await initMongo();


        // init MySQL / Sequelize
        await testSequelizeConnection();
        // Optionally sync models - be careful in prod environments. For test task it's fine.
        await sequelize.sync({ alter: true }); // use { force: true } only if you want to reset tables


        app.listen(PORT, () => {

        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

start();