require("dotenv").config();
const express = require("express");
const app = express();

const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");

const { logger } = require("./middleware/loggerMiddleware");
const errorHandler = require("./middleware/errorMiddleware");

app.use(express.json());
app.use(logger);

app.use("/",authRoutes);
app.use("/events",eventRoutes);

app.use(errorHandler);

module.exports = app;