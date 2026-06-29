require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const cors = require("cors");

const vehicleRoutes = require("./routes/vehicleRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", function (req, res) {
    res.send("Military Vehicle Archive Backend is running");
});

app.use("/api/vehicles", vehicleRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, function () {
    console.log("Server is running on http://localhost:" + PORT);
});