const express = require("express");
const { getDB } = require("../db/connect");
const router = express.Router();
const { ObjectId } = require("mongodb");

// GET all groups
router.get("/", async (req, res) => {
  const db = getDB();
  const groups = await db.collection("groups").find().toArray();
  res.send(groups);
});

// GET group by ID
router.get("/:id", async (req, res) => {
  const db = getDB();
  const group = await db
    .collection("groups")
    .findOne({ _id: new ObjectId(req.params.id) });
  res.send(group);
});

// POST: create group
router.post("/", async (req, res) => {
  const db = getDB();
  const result = await db.collection("groups").insertOne(req.body);
  res.send(result);
});

// PATCH: update group
router.patch("/:id", async (req, res) => {
  const db = getDB();
  const { id } = req.params;

  // Validate ObjectId
  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid group ID" });
  }

  try {
    // Clone and sanitize the update payload
    const updatedData = { ...req.body };
    delete updatedData._id; // 🚫 Prevent immutable _id update

    const result = await db
      .collection("groups")
      .updateOne({ _id: new ObjectId(id) }, { $set: updatedData });

    console.log("Update result:", result); // Log to terminal

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Group not found" });
    }

    if (result.modifiedCount === 0) {
      return res.status(200).json({ message: "No changes detected", result });
    }

    res.status(200).json({ message: "Group updated successfully", result });
  } catch (error) {
    console.error("Error updating group:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE: delete group
router.delete("/:id", async (req, res) => {
  const db = getDB();
  const result = await db
    .collection("groups")
    .deleteOne({ _id: new ObjectId(req.params.id) });
  res.send(result);
});

module.exports = router;
