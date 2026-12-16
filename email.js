const person = {
  firstName: "Андрій",
  lastName: "Мельник",
  age: 28,
};

person.email = "andriy.melnyk@example.com";
delete person.age;

console.log(person);