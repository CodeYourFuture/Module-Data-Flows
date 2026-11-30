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

function hogwartsOnly(objects) {
  let hogwartsians = "";
  for (const object of objects)
    if (object.house === "Gryffindor") {
      const firstName = object.firstName;
      const lastName = object.lastName;
      const fullName = `${firstName} ${lastName}`;
      hogwartsians = hogwartsians.concat("\n", fullName);
    }
  return hogwartsians;
}

function teachersHavePet(objects) {
  let teachers = "";
  for (const object of objects)
    if (object.pet != null && object.occupation === "Teacher") {
      const firstName = object.firstName;
      const lastName = object.lastName;
      const fullName = `${firstName} ${lastName}`;
      teachers = teachers.concat("\n", fullName);
    }
  return teachers;
}

console.log(hogwartsOnly(hogwarts));
console.log(teachersHavePet(hogwarts));
