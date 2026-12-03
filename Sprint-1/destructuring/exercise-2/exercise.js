let hogwarts = [
  {
    firstName: "Harry",
    lastName: "Potter",
    house: "Gryffindor",
    pet: "Owl",
    occupation: "Student",
  },
  {
    firstName: "Ron",
    lastName: "Weasley",
    house: "Gryffindor",
    pet: "Scabbers",
    occupation: "Student",
  },
  {
    firstName: "Hermione",
    lastName: "Granger",
    house: "Gryffindor",
    pet: "Cat",
    occupation: "Student",
  },
  {
    firstName: "Draco",
    lastName: "Malfoy",
    house: "Slytherin",
    pet: null,
    occupation: "Student",
  },
  {
    firstName: "Cedric",
    lastName: "Diggory",
    house: "HufflePuff",
    pet: null,
    occupation: "Student",
  },
  {
    firstName: "Severus",
    lastName: "Snape",
    house: "Slytherin",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Filius",
    lastName: "Flitwick",
    house: "Ravenclaw",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Pomona",
    lastName: "Sprout",
    house: "Hufflepuff",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Minerva",
    lastName: "McGonagall",
    house: "Gryffindor",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Albus",
    lastName: "Dumbledore",
    house: "Gryffindor",
    pet: "Phoenix",
    occupation: "Teacher",
  },
];

// Gryffindors
function gryffindors(hogwarts) {
  console.log("Gryffindor members:");
  for (const person of hogwarts) {
    const { firstName, lastName, house } = person;
    if (house === "Gryffindor") {
      console.log(`${firstName} ${lastName}`);
    }
  }
}

// Teachers With Pets
function teachersWithPets(hogwarts) {
  console.log("Teachers with Pets:");
  for (const person of hogwarts) {
    const { firstName, lastName, pet, occupation } = person;
    if (!(pet === null) && occupation === "Teacher") {
      console.log(`${firstName} ${lastName}`);
    }
  }
}
// calling functions
gryffindors(hogwarts);

teachersWithPets(hogwarts);
