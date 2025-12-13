const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// 1️⃣ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// 2️⃣ Schema + Model
const UserSchema = new mongoose.Schema({
  name: String
});
const User = mongoose.model("User", UserSchema);

// 3️⃣ API to store data
app.post("/add", async (req, res) => {
  const { name } = req.body;

  try {
    const user = new User({ name });
    await user.save();
    res.json({ message: "Saved!", data: user });
  } catch (err) {
    res.json({ message: "Error", error: err });
  }
});

// 4️⃣ Serve HTML file
app.use(express.static(__dirname));

app.listen(3000, () => console.log("Server running on port 3000"));
