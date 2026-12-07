const { MongoClient, ServerApiVersion } = require("mongodb");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const uri =
  "mongodb+srv://ashepashe:8CvxSU69y02NHWkd@cluster0.uo9cj9u.mongodb.net/ashepashe?retryWrites=true&w=majority";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let db;

// Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    db = client.db("ashepashe");
    console.log(
      "✅ Pinged your deployment. You successfully connected to MongoDB!!"
    );
    return db;
  } catch (error) {
    console.error("❌ MongoDB error:", error);
  }
}

connectDB();

// ✅ FIX: Make db available to ALL routes
app.use((req, res, next) => {
  req.db = db;
  next();
});

// Import routes AFTER db middleware
const routes = require("./src/routes");
app.use("/api", routes);

// Basic routes
app.get("/", (req, res) => {
  res.send("🚀 AshePashe Server Running!");
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Server healthy!" });
});

app.listen(port, () => {
  console.log(`🚀 Server running on PORT: ${port}`);
});
