
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const dns = require("dns");
const passport = require("passport");

dotenv.config();

const usersRouter = require("./routes/users.router");
const sessionsRouter = require("./routes/sessions.router");
const productsRouter = require("./routes/products.router");
const cartsRouter = require("./routes/carts.router");
const ticketsRouter = require("./routes/tickets.router");
const mocksRouter = require("./routes/mocks.router");
const petsRouter = require("./routes/pets.router");
const adoptionRouter = require("./routes/adoption.router");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

require("./config/passport.config");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(express.json());
app.use(passport.initialize());

app.use("/api/users", usersRouter);
app.use("/api/sessions", sessionsRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/api/tickets", ticketsRouter);
app.use("/api/mocks", mocksRouter);
app.use("/api/pets", petsRouter);
app.use("/api/adoptions", adoptionRouter);

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/health", (_req, res) =>
  res.status(200).json({ status: "ok" })
);

const PORT = process.env.PORT || 8080;

if (require.main === module) {
  if (!process.env.MONGO_URL) {
    console.error("Falta configurar MONGO_URL en .env");
    process.exit(1);
  }

  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("MongoDB conectado correctamente");
      console.log("Base de datos utilizada:", mongoose.connection.name);

      app.listen(PORT, () =>
        console.log(`Servidor escuchando en puerto ${PORT}`)
      );
    })
    .catch((error) => {
      console.error("Error al conectar con MongoDB:", error);
      process.exit(1);
    });
}

module.exports = app;
