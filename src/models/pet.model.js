
const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  specie: {
    type: String,
    required: true
  },

  birthDate: {
    type: Date,
    required: true
  },

  adopted: {
    type: Boolean,
    default: false
  },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  }
});

const Pet = mongoose.model("Pet", petSchema);

module.exports = Pet;
