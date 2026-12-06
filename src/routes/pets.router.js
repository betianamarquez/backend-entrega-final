const express = require("express");
const router = express.Router();

const Pet = require("../models/pet.model");

// Obtener todas las mascotas guardadas
router.get("/", async (req, res) => {
  try {
    const pets = await Pet.find();

    res.status(200).json({
      status: "success",
      total: pets.length,
      payload: pets
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

module.exports = router;