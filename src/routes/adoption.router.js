
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Pet = require("../models/pet.model");
const User = require("../models/user.model");

// Obtener todas las mascotas adoptadas
router.get("/", async (req, res) => {
  try {
    const adoptions = await Pet.find({ adopted: true })
      .populate("owner", "first_name last_name email");

    return res.status(200).json({
      status: "success",
      total: adoptions.length,
      payload: adoptions
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

// Adoptar una mascota
router.post("/:uid/:pid", async (req, res) => {
  try {
    const { uid, pid } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(uid) ||
      !mongoose.Types.ObjectId.isValid(pid)
    ) {
      return res.status(400).json({
        status: "error",
        message: "El ID del usuario o de la mascota no es válido"
      });
    }

    const user = await User.findById(uid);
    const pet = await Pet.findById(pid);

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "Usuario no encontrado"
      });
    }

    if (!pet) {
      return res.status(404).json({
        status: "error",
        message: "Mascota no encontrada"
      });
    }

    if (pet.adopted) {
      return res.status(400).json({
        status: "error",
        message: "Esta mascota ya fue adoptada"
      });
    }

    pet.adopted = true;
    pet.owner = user._id;

    await pet.save();

    if (!user.pets.some(id => id.toString() === pet._id.toString())) {
      user.pets.push(pet._id);
      await user.save();
    }

    return res.status(201).json({
      status: "success",
      message: "Adopción realizada correctamente",
      payload: pet
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

module.exports = router;
