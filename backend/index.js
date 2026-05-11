const connectDB = require("./config/db");

const express = require("express");

const cors = require("cors");

const app = express();

connectDB();

app.use(cors());

const notesRoutes = require("./routes/notesRoutes");

app.use(express.json());

app.use("/notes", notesRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
