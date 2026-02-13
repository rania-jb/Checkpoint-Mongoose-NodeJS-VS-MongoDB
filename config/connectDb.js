const mongoose = require("mongoose"); // Importation de Mongoose

const connectDataBase = async () => {     // Fonction asynchrone pour se connecter à la base de données
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("database connected Ok :)");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDataBase;// Exportation de la fonction de connexion à la base de données
