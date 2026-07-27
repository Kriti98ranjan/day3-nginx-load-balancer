const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;
const INSTANCE = process.env.INSTANCE_NAME || "Unknown";

app.get("/api", (req, res) => {
  res.json({
    success: true,
    instance: INSTANCE,
    message: "Response from backend server",
  });
});

app.listen(PORT, () => {
  console.log(`${INSTANCE} running on port ${PORT}`);
});