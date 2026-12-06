const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const proxyquire = require("proxyquire").noCallThru();
const express = require("express");
function makeApp(service) {
  const router = proxyquire("../src/routes/users.router", {"../services/users.service": service});
  const app = express(); app.use(express.json()); app.use("/api/users", router); return app;
}
test("POST /api/users crea un usuario y responde 201", async () => {
  const app = makeApp({ createUser: async data => ({ _id:"abc123", ...data, password:"hash" }) });
  const res = await request(app).post("/api/users").send({first_name:"Ana",last_name:"Pérez",email:"ana@example.com",age:25,password:"Clave123"});
  assert.equal(res.status,201); assert.equal(res.body.status,"success"); assert.equal(res.body.user.email,"ana@example.com");
});
test("POST /api/users responde 400 ante email duplicado", async () => {
  const app = makeApp({ createUser: async () => { throw new Error("El email ya está registrado"); } });
  const res = await request(app).post("/api/users").send({first_name:"Ana",last_name:"Pérez",email:"ana@example.com",age:25,password:"Clave123"});
  assert.equal(res.status,400); assert.equal(res.body.message,"El email ya está registrado");
});
