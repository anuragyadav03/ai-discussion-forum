const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDb = require("./config/db");

dotenv.config();
connectDb();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Api is running ...");
});
// Routes
app.use("/api/posts", require("./routes/postRoutes"));

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
