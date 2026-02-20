const express = require("express");
const os = require("os");

const app = express();

app.get("/whoami", (req, res) => {
  res.json({
    container: os.hostname(),
    time: new Date().toISOString()
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("App running on port 3000");
});
