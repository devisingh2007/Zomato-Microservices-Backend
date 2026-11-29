
const {
    getChannel,
    QUEUE
} = require("../config/rabbitmq");

const pool = require("../config/db");

const startConsumer = async () => {
    const channel = getChannel();

    if (!channel) {
        throw new Error(
            "RabbitMQ channel is not ready"
        );
    }

    channel.consume(QUEUE, async (message) => {
        if (!message) return;

        try {
            const event = JSON.parse(
                message.content.toString()
            );

            console.log(
                "Delivery Service received:",
                event.type
            );

            if (event.type === "order.created") {
                const query = `
                    INSERT INTO deliveries
                    (
                        order_id,
                        restaurant_id,
                        delivery_status,
                        delivery_address
                    )
                    VALUES ($1, $2, $3, $4)
                    RETURNING *
                `;

                await pool.query(query, [
                    event.orderId,
                    event.restaurantId,
                    "PENDING",
                    event.deliveryAddress
                ]);

                console.log(
                    "Delivery record created for order:",
                    event.orderId
                );
            }

            channel.ack(message);

        } catch (error) {
            console.error(
                "Delivery event processing failed:",
                error.message
            );
        }
    });

    console.log(
        "Delivery Service listening for order events"
    );
};

module.exports = startConsumer;