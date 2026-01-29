import Load from "../models/loadModel.js";

export const createLoads = async (req, res) => {
  try {
    const loads = Array.isArray(req.body) ? req.body : [req.body];

    if (loads.length === 0) {
      return res.status(400).json({ message: "Empty request body" });
    }

    const result = await Load.insertMany(loads, { ordered: false });

    console.log("Data inserted successfully");
    res.status(201).json({
      message: "Data inserted successfully",
    });
  } catch (error) {
    console.error("Database operation failed:", error.message);
    res.status(500).json({
      message: "Database operation failed",
      error: error.message,
    });
  }
};

export const getLoads = async (req, res) => {
  try {
    const loads = await Load.find();
    console.log("Data fetched successfully");
    res.status(200).json(loads);
  } catch (error) {
    console.error("Controller error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
