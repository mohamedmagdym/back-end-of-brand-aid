const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");

router.post("/", async (req, res) => {
  console.log("1- Backend: request reached /api/register");
  console.log("2- Backend: received body:", req.body);

  try {
    const { firstName, lastName, phone, department } = req.body;

    if (!firstName || !lastName || !phone || !department) {
      console.log("3- Backend failed: missing required fields");
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newRegistration = new Registration({
      firstName,
      lastName,
      phone,
      department,
    });

    await newRegistration.save();

    console.log("3- Backend success: data saved to database");
    console.log("4- Saved data:", newRegistration);

    res.status(201).json({
      message: "Registration saved successfully",
      data: newRegistration,
    });
  } catch (error) {
    console.log("3- Backend failed: server/database error");
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });

    console.log("GET /api/register success");
    console.log(registrations);

    res.status(200).json(registrations);
  } catch (error) {
    console.log("GET /api/register failed");
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

router.delete("/:id", async (req, res) => {
  console.log("DELETE /api/register/:id request reached");
  console.log("ID to delete:", req.params.id);

  try {
    const deletedRegistration = await Registration.findByIdAndDelete(
      req.params.id,
    );

    if (!deletedRegistration) {
      console.log("Delete failed: registration not found");
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    console.log("Delete success:", deletedRegistration);

    res.status(200).json({
      message: "Registration deleted successfully",
      data: deletedRegistration,
    });
  } catch (error) {
    console.log("Delete failed: server/database error");
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

module.exports = router;
