const connectDataBase = require("./config/connectDb"); // Importation de la fonction de connexion à la base de données
const Person = require("./Models/Person"); // Importation du modèle Person

connectDataBase(); // Connexion à la base de données

// Création d'une nouvelle personne
const person = new Person({
  name: "John",
  age: 25,
  favoriteFoods: ["pizza", "pasta"],
});

// Sauvegarde dans la base
person.save()
  .then((savedPerson) => console.log(savedPerson)) // Affiche la personne sauvegardée
  .catch(err => console.log(err));

// Création de plusieurs personnes à la fois
const arrayOfPeople = [
  { name: "Mary", age: 30, favoriteFoods: ["burritos"] },
  { name: "Peter", age: 22, favoriteFoods: ["pizza"] },
  { name: "Anna", age: 28, favoriteFoods: ["burritos", "steak"] },
];
Person.create(arrayOfPeople)
  .then((createdPeople) => console.log(createdPeople))
  .catch((err) => console.log(err));

// Rechercher toutes les personnes nommées John
Person.find({ name: "John" })
  .then((foundPeople) => console.log(foundPeople)) 
  .catch((err) => console.log(err));

// Rechercher une personne qui aime les burritos
Person.findOne({ favoriteFoods: "burritos" })
  .then((foundPerson) => console.log(foundPerson))
  .catch((err) => console.log(err));

// Rechercher une personne par son ID
Person.findById("698f08e6132220aaaa7398ca")
  .then((foundPerson) => console.log(foundPerson))
  .catch((err) => console.log(err));

// Mettre à jour une personne en ajoutant un aliment à son tableau favoriteFoods
Person.findById("698f03b69abb2d51a414dcea")
  .then((person) => {
    if (!person) {
      console.log("Person not found");
      return;
    }

    // Ajouter hamburger à favoriteFoods
    person.favoriteFoods.push("hamburger");

    // Sauvegarder la modification
    return person.save();
  })
  .then((updatedPerson) => {
    if (updatedPerson) {
      console.log("Updated Person:", updatedPerson);
    }
  })
  .catch((err) => console.log(err));

// Mettre à jour l'âge d'une personne nommée John
Person.findOneAndUpdate(
  { name: "John" },
  { age: 20 },
  { new: true }
)
  .then((updatedPerson) => console.log("Updated:", updatedPerson))
  .catch((err) => console.log(err));

// Supprimer une personne par son ID
Person.findByIdAndDelete("698f03b69abb2d51a414dcea")
  .then((removedPerson) => console.log("Deleted:", removedPerson))
  .catch((err) => console.log(err)); 

// Supprimer toutes les personnes nommées Mary
Person.deleteMany({ name: "Mary" })
  .then((result) => console.log("Delete Result:", result))
  .catch((err) => console.log(err));

// Rechercher les personnes qui aiment les burritos, trier par nom, limiter à 2 résultats et exclure l'âge
Person.find({ favoriteFoods: "burritos" })
  .sort({ name: 1 })        // Trier par ordre croissant
  .limit(2)                 // Limiter à 2 résultats
  .select("-age")           // Exclure le champ age
  .then((data) => console.log("Filtered Result:", data))
  .catch((err) => console.log(err));
