// require("dotenv").config();
// const createError = require("http-errors");
// const express = require("express");
// const path = require("path");
// const cookieParser = require("cookie-parser");
// const logger = require("morgan");
// const cors = require("cors");

// const connectDB = require("./config/db");


// connectDB();

// const indexRouter = require("./routes/auth");
// const authRouter = require("./routes/auth");
// const taskRouter = require("./routes/Task");

// const app = express();

// // Middleware
// app.use(logger("dev"));
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(cookieParser());
// app.use(cors());

// // Routes

// app.use("/api/auth", authRouter);
// app.use("/api/tasks", taskRouter);


// app.use(function (req, res, next) {
//   next(createError(404));
// });


// app.use(function (err, req, res, next) {
//   res.status(err.status || 500).json({
//     message: err.message,
//     error: req.app.get("env") === "development" ? err : {},
//   });
// });

// module.exports = app;



require("dotenv").config();
const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const cors = require("cors");

const connectDB = require("./config/db");

connectDB();

const authRouter = require("./routes/auth");
const taskRouter = require("./routes/Task");

const app = express();

// Middleware
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors());

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);

// Serve React frontend
const frontendBuildPath = path.join(__dirname, "../frontend/build");
app.use(express.static(frontendBuildPath));
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendBuildPath, "index.html"));
});

// Error handling
app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({
    message: err.message,
    error: req.app.get("env") === "development" ? err : {},
  });
});

module.exports = app;
