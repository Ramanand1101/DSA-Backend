const express = require("express");
const cors = require("cors");

const app = express();

// ✅ Enable CORS (allow Next.js frontend)
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/topics", require("./routes/topic.routes"));
app.use("/api/progress", require("./routes/progress.routes"));

module.exports = app;
