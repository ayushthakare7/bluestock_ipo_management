const express = require("express");
const cors = require("cors");
const ipoRoutes = require("./routes/ipo.routes");
const companyRoutes = require("./routes/company.routes");
const registrarRoutes = require("./routes/registrar.routes");

const leadManagerRoutes = require("./routes/leadManager.routes");

const errorHandler = require("./middlewares/error.middleware");


const dashboardRoutes = require("./routes/dashboard.routes");

const limiter = require("./middlewares/rateLimiter.middleware");



const app = express();



app.use(cors());
app.use(express.json());
app.use("/api", limiter);

app.use("/api/v1/lead-managers", leadManagerRoutes);

app.use("/api/v1/registrars", registrarRoutes);

app.use("/api/v1/companies", companyRoutes);

app.use("/api/v1/ipos", ipoRoutes);

app.use("/api/v1/dashboard", dashboardRoutes);



app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "IPO Management Service is running 🚀",
  });
});



app.use(errorHandler);

module.exports = app;