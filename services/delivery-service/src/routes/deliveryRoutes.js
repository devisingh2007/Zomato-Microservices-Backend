
const express = require("express");
const router = express.Router();

const {
    assignDelivery,
    getAllDeliveries,
    getDeliveryByOrderId
} = require("../controllers/deliveryController");

router.post("/:orderId/assign", assignDelivery);

router.get("/", getAllDeliveries);

router.get("/:orderId", getDeliveryByOrderId);

module.exports = router;