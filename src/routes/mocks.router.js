const express = require("express");
const router = express.Router();

const { generateUsers, generatePets } = require("../utils/mocking");

const User = require("../models/user.model");
const Pet = require("../models/pet.model");

// Generar 50 usuarios ficticios
router.get("/mockingusers", async (req, res) => {
  try {
    const users = await generateUsers(50);

    res.status(200).json({
      status: "success",
      payload: users
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

// Generar 100 mascotas ficticias
router.get("/mockingpets", (req, res) => {
  try {
    const pets = generatePets(100);

    res.status(200).json({
      status: "success",
      payload: pets
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

// Generar e insertar usuarios y mascotas en MongoDB
router.post("/generateData", async (req, res) => {
  try {
    const usersQuantity = Number(req.body.users);
    const petsQuantity = Number(req.body.pets);

    if (
      !Number.isInteger(usersQuantity) ||
      !Number.isInteger(petsQuantity) ||
      usersQuantity < 0 ||
      petsQuantity < 0
    ) {
      return res.status(400).json({
        status: "error",
        message: "users y pets deben ser números enteros mayores o iguales a 0"
      });
    }

    const users = await generateUsers(usersQuantity);
    const pets = generatePets(petsQuantity);

    const insertedUsers = await User.insertMany(users);
    const insertedPets = await Pet.insertMany(pets);

    res.status(201).json({
      status: "success",
      message: "Datos generados e insertados correctamente",
      usersInserted: insertedUsers.length,
      petsInserted: insertedPets.length
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});


module.exports = router;