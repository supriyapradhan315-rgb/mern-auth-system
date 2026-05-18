require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./db");

const authRoutes = require("./routes/authRoutes");

const app = express();


// connect database
connectDB();


// middleware
app.use(cors({
  origin: [
    "http://localhost:3000",
   "https://mern-auth-system-1-c5ht.onrender.com",
  ],
  credentials: true,

}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// routes
app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
  res.send("Server Running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});