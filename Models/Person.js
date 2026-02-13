const mongoose = require('mongoose'); // Importation de Mongoose

// Création du schéma Person
const personSchema = new mongoose.Schema({
  
  // Nom obligatoire
  name: {
    type: String,
    required: true
  },

  // Age optionnel
  age: Number,

  // Tableau de chaînes de caractères
  favoriteFoods: [String]

});

// Création du modèle
module.exports = mongoose.model('Person', personSchema);
