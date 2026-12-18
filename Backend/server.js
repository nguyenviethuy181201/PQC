
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello PQC Backend!");
});

app.listen(3000, "127.0.0.1", () => {
    console.log("Server running at http://localhost:3000");
});
