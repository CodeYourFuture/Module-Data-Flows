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

// Task 1
function displayGryffindorMembers(people) {
  people.forEach((person) => {
    const { firstName, lastName, house } = person;

    if (house === "Gryffindor") {
      console.log(`${firstName} ${lastName}`);
    }
  });
}

// Task 2
function displayTeachersWithPets(people) {
  people.forEach((person) => {
    const { firstName, lastName, pet, occupation } = person;

    if (occupation === "Teacher" && pet !== null) {
      console.log(`${firstName} ${lastName}`);
    }
  });
}

console.log("Task 1");
console.log("");
console.log("```");
displayGryffindorMembers(hogwarts);
console.log("```");
console.log("");
console.log("Task 2");
console.log("```");
displayTeachersWithPets(hogwarts);
console.log("```");
