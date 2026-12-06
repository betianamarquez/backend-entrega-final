const { faker } = require("@faker-js/faker");
const bcrypt = require("bcrypt");

// Generar usuarios ficticios
const generateUsers = async (quantity) => {
  const users = [];
  const hashedPassword = await bcrypt.hash("coder123", 10);

  for (let i = 0; i < quantity; i++) {
    users.push({
      _id: faker.database.mongodbObjectId(),
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email().toLowerCase(),
      age: faker.number.int({ min: 18, max: 70 }),
      password: hashedPassword,
      role: faker.helpers.arrayElement(["user", "admin"]),
      pets: []
    });
  }

  return users;
};

// Generar mascotas ficticias
const generatePets = (quantity) => {
  const pets = [];
  const names = ["Luna", "Max", "Toby", "Milo", "Nina", "Rocky"];

  for (let i = 0; i < quantity; i++) {
    pets.push({
      name: faker.helpers.arrayElement(names),
      specie: faker.helpers.arrayElement(["Perro", "Gato", "Conejo", "Ave"]),
      birthDate: faker.date.past({ years: 10 }),
      adopted: false,
      owner: null
    });
  }

  return pets;
};

// Exportar las funciones
module.exports = {
  generateUsers,
  generatePets
};