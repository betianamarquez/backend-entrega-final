/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gestión de usuarios
 */
 /**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Registrar un usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UserInput' }
 *     responses:
 *       201: { description: Usuario creado correctamente }
 *       400: { description: El email ya está registrado }
 *   get:
 *     summary: Listar usuarios (solo administrador)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de usuarios }
 *       401: { description: No autenticado }
 *       403: { description: Sin permisos }
 */
 /**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Obtener usuario por ID (solo administrador)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses:
 *       200: { description: Usuario encontrado }
 *       404: { description: Usuario no encontrado }
 *   put:
 *     summary: Actualizar usuario (solo administrador)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UserInput' }
 *     responses:
 *       200: { description: Usuario actualizado }
 *       404: { description: Usuario no encontrado }
 *   delete:
 *     summary: Eliminar usuario (solo administrador)
 *     tags: [Users]
 *     security: [{ bearerAuth: [] }]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses:
 *       200: { description: Usuario eliminado }
 *       404: { description: Usuario no encontrado }
 */


const express = require("express");
const passport = require("passport");

const usersService = require("../services/users.service");
const authorization = require("../middlewares/authorization");

const router = express.Router();



router.post("/", async (req, res) => {

  try {

    const userCreated = await usersService.createUser(req.body);

    res.status(201).json({
      status: "success",
      message: "Usuario creado correctamente",
      user: userCreated
    });

  } catch (error) {

    console.error(error);

    if (error.message === "El email ya está registrado") {
      return res.status(400).json({
        status: "error",
        message: error.message
      });
    }

    res.status(500).json({
      status: "error",
      message: "Error al crear el usuario",
      error: error.message
    });
  }
});


router.get(
  "/",

  passport.authenticate("current", {
    session: false
  }),

  authorization("admin"),

  async (req, res) => {

    try {

      const users = await usersService.getAllUsers();

      res.status(200).json({
        status: "success",
        users
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        status: "error",
        message: "Error al obtener los usuarios",
        error: error.message
      });
    }
  }
);



router.get(
  "/:id",

  passport.authenticate("current", {
    session: false
  }),

  authorization("admin"),

  async (req, res) => {

    try {

      const user = await usersService.getUserById(
        req.params.id
      );

      if (!user) {
        return res.status(404).json({
          status: "error",
          message: "Usuario no encontrado"
        });
      }

      res.status(200).json({
        status: "success",
        user
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        status: "error",
        message: "Error al obtener el usuario",
        error: error.message
      });
    }
  }
);


router.put(
  "/:id",

  passport.authenticate("current", {
    session: false
  }),

  authorization("admin"),

  async (req, res) => {

    try {

      const updatedUser = await usersService.updateUser(
        req.params.id,
        req.body
      );

      res.status(200).json({
        status: "success",
        message: "Usuario actualizado correctamente",
        user: updatedUser
      });

    } catch (error) {

      console.error(error);

      if (error.message === "Usuario no encontrado") {
        return res.status(404).json({
          status: "error",
          message: error.message
        });
      }

      res.status(500).json({
        status: "error",
        message: "Error al actualizar el usuario",
        error: error.message
      });
    }
  }
);


router.delete(
  "/:id",

  passport.authenticate("current", {
    session: false
  }),

  authorization("admin"),

  async (req, res) => {

    try {

      const deletedUser = await usersService.deleteUser(
        req.params.id
      );

      res.status(200).json({
        status: "success",
        message: "Usuario eliminado correctamente",
        user: deletedUser
      });

    } catch (error) {

      console.error(error);

      if (error.message === "Usuario no encontrado") {
        return res.status(404).json({
          status: "error",
          message: error.message
        });
      }

      res.status(500).json({
        status: "error",
        message: "Error al eliminar el usuario",
        error: error.message
      });
    }
  }
);


module.exports = router;