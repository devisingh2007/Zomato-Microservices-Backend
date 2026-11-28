require("dotenv").config();

const express = require("express");
const cors = require("cors");

const pool = require("./config/db");
const { createDeliveryTable } = require("./models/Delivery");
const deliveryRoutes = require("./routes/deliveryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Delivery Service is running"
    });
});

app.use("/api/deliveries", deliveryRoutes);

const PORT = process.env.PORT || 5003;

const startServer = async () => {
    try {
        // Step 1: Connect PostgreSQL
        await pool.query("SELECT NOW()");
        console.log("PostgreSQL connected");

        // Step 2: Create database table
        await createDeliveryTable();

        // Step 3: Start Express server
        app.listen(PORT, () => {
            console.log(`Delivery Service running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();