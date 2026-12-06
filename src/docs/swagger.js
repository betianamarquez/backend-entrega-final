const swaggerJsdoc = require("swagger-jsdoc");
module.exports = swaggerJsdoc({
  definition: {
    openapi: "3.0.3",
    info: { title: "API Backend - Users", version: "1.0.0", description: "Documentación del módulo de usuarios" },
    servers: [{ url: "http://localhost:8080" }],
    components: {
      securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
      schemas: { UserInput: {
        type: "object", required: ["first_name","last_name","email","age","password"],
        properties: {
          first_name: {type:"string",example:"Betiana"}, last_name:{type:"string",example:"Marquez"},
          email:{type:"string",format:"email",example:"betiana@example.com"}, age:{type:"integer",example:27},
          password:{type:"string",format:"password",example:"ClaveSegura123"}, role:{type:"string",example:"user"}
        }
      }}
    }
  },
  apis: ["./src/routes/users.router.js"]
});
