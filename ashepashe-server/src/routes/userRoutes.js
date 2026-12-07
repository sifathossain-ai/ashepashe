const express = require("express");
const router = express.Router();

// GET /api/users - Get all users
router.get("/", async (req, res) => {
  try {
    // ✅ Check if db is available
    if (!req.db) {
      return res.status(500).json({
        success: false,
        message: "Database not connected",
      });
    }

    const users = await req.db.collection("users").find().toArray();
    res.json({ success: true, data: users });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ success: false, message: "Error fetching users" });
  }
});

// POST /api/users - Create new user
router.post("/", async (req, res) => {
  try {
    // ✅ Check if db is available
    if (!req.db) {
      return res.status(500).json({
        success: false,
        message: "Database not connected",
      });
    }

    const { email, role, created_at, last_log_in } = req.body;
    console.log("Creating user:", req.body);

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const existingUser = await req.db.collection("users").findOne({ email });

    if (existingUser) {
      await req.db
        .collection("users")
        .updateOne(
          { email },
          { $set: { last_log_in: last_log_in || new Date().toISOString() } }
        );

      return res.status(200).json({
        success: true,
        message: "User login successful",
        data: existingUser,
        isNewUser: false,
      });
    }

    const newUser = {
      email,
      role: role || "user",
      created_at: created_at || new Date().toISOString(),
      last_log_in: last_log_in || new Date().toISOString(),
      profileStatus: "active",
      updatedAt: new Date().toISOString(),
    };

    const result = await req.db.collection("users").insertOne(newUser);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: { ...newUser, _id: result.insertedId },
      isNewUser: true,
    });
  } catch (error) {
    console.error("Error in user creation:", error);
    res.status(500).json({
      success: false,
      message: "Error creating user account",
    });
  }
});

module.exports = router;
