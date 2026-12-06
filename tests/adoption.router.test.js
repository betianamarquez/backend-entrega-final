
const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const proxyquire = require("proxyquire").noCallThru();
const express = require("express");

const uid = "507f1f77bcf86cd799439011";
const pid = "507f1f77bcf86cd799439012";

function makeApp({ user = null, pet = null, pets = [], findError = null } = {}) {
  const Pet = {
    find: () => ({
      populate: async () => {
        if (findError) throw new Error(findError);
        return pets;
      }
    }),
    findById: async () => pet
  };

  const User = {
    findById: async () => user
  };

  const mongoose = {
    Types: {
      ObjectId: {
        isValid: id => /^[a-f\d]{24}$/i.test(id)
      }
    }
  };

  const router = proxyquire("../src/routes/adoption.router", {
    mongoose,
    "../models/pet.model": Pet,
    "../models/user.model": User
  });

  const app = express();
  app.use(express.json());
  app.use("/api/adoptions", router);
  return app;
}

test("GET /api/adoptions devuelve las mascotas adoptadas", async () => {
  const app = makeApp({ pets: [{ name: "Luna", adopted: true }] });

  const res = await request(app).get("/api/adoptions");

  assert.equal(res.status, 200);
  assert.equal(res.body.status, "success");
  assert.equal(res.body.total, 1);
});

test("GET /api/adoptions responde 500 si ocurre un error", async () => {
  const app = makeApp({ findError: "Error de base de datos" });

  const res = await request(app).get("/api/adoptions");

  assert.equal(res.status, 500);
  assert.equal(res.body.status, "error");
});

test("POST /api/adoptions/:uid/:pid rechaza IDs inválidos", async () => {
  const app = makeApp();

  const res = await request(app).post("/api/adoptions/123/456");

  assert.equal(res.status, 400);
});

test("POST responde 404 si el usuario no existe", async () => {
  const app = makeApp();

  const res = await request(app).post(`/api/adoptions/${uid}/${pid}`);

  assert.equal(res.status, 404);
  assert.equal(res.body.message, "Usuario no encontrado");
});

test("POST responde 404 si la mascota no existe", async () => {
  const app = makeApp({ user: { _id: uid, pets: [] } });

  const res = await request(app).post(`/api/adoptions/${uid}/${pid}`);

  assert.equal(res.status, 404);
  assert.equal(res.body.message, "Mascota no encontrada");
});

test("POST responde 400 si la mascota ya fue adoptada", async () => {
  const app = makeApp({
    user: { _id: uid, pets: [] },
    pet: { _id: pid, adopted: true }
  });

  const res = await request(app).post(`/api/adoptions/${uid}/${pid}`);

  assert.equal(res.status, 400);
  assert.equal(res.body.message, "Esta mascota ya fue adoptada");
});

test("POST realiza una adopción correctamente", async () => {
  const user = {
    _id: uid,
    pets: [],
    save: async function () {}
  };

  const pet = {
    _id: pid,
    adopted: false,
    save: async function () {}
  };

  const app = makeApp({ user, pet });

  const res = await request(app).post(`/api/adoptions/${uid}/${pid}`);

  assert.equal(res.status, 201);
  assert.equal(res.body.status, "success");
  assert.equal(pet.adopted, true);
  assert.equal(pet.owner, uid);
  assert.equal(user.pets.length, 1);
});
