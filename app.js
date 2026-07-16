require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const router = require("./routes/routes");
const cron = require("node-cron");
const UserModel = require("./model/userSchema");
const axios = require("axios");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;
const DB_URI = process.env.DB;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

const requiredEnv = ["DB", "SECRET_KEY", "WEATHER_API_KEY"];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length) {
  console.error(`Missing required env variables: ${missingEnv.join(", ")}`);
  process.exit(1);
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(router);
app.use(notFound);
app.use(errorHandler);

mongoose
  .connect(DB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  });

const getPowerPeak = async (userId, projectIndex, productIndex, product) => {
  try {
    if (!product || !product.lat || !product.lon) return;

    const response = await axios.get(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${product.lat},${product.lon}/today`,
      {
        params: {
          unitGroup: "metric",
          key: WEATHER_API_KEY,
          contentType: "json",
          solarTiltAngle: product.tilt,
        },
      }
    );

    const solarEnergy = response?.data?.days?.[0]?.solarenergy;
    if (solarEnergy === undefined) return;

    const powerPeakField = `projects.${projectIndex}.products.${productIndex}.powerpeak`;
    await UserModel.findByIdAndUpdate(userId, { [powerPeakField]: solarEnergy });
  } catch (error) {
    console.error("Weather API error:", error);
  }
};

const updatePowerPeak = async () => {
  try {
    const users = await UserModel.find({});

    await Promise.all(
      users.map((user) =>
        Promise.all(
          (user.projects || []).flatMap((project, projectIndex) =>
            (project.products || []).map((product, productIndex) =>
              getPowerPeak(user._id, projectIndex, productIndex, product)
            )
          )
        )
      )
    );
  } catch (error) {
    console.error("updatePowerPeak failed:", error);
  }
};

cron.schedule("0 1 * * *", () => {
  updatePowerPeak();
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "./view", "frontend", "build")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "./view", "frontend", "build", "index.html"));
  });
}

app.listen(PORT, () => console.log("Server running on port " + PORT));
