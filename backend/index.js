const express = require("express");
const cors = require("cors");
const askhubRoute = require("./routes/askhub");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/askhub", askhubRoute);

app.listen(4000, () => {
  console.log("AskHub AI API running on port 4000");
});