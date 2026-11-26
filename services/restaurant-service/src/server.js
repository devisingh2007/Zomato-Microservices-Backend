require("dotenv").config();

const express =
  require("express");

const cors =
  require("cors");

const connectDB =
  require("./config/db");


const restaurantRoutes =
  require("./routes/restaurantRoutes");


const app =
  express();


app.use(cors());

app.use(
  express.json()
);


app.get(
  "/health",
  (req, res) => {

    res.json({
      service:
        "restaurant-service",

      status:
        "OK"
    });

  }
);


app.use(
  "/api/restaurants",
  restaurantRoutes
);


const PORT =
  process.env.PORT ||
  5002;


const startServer =
  async () => {

    try {

      await connectDB();


      app.listen(
        PORT,
        () => {

          console.log(
            `Restaurant Service running on port ${PORT}`
          );

        }
      );

    } catch (error) {

      console.error(
        "Failed to start Restaurant Service:",
        error.message
      );

      process.exit(1);
    }
  };


startServer();