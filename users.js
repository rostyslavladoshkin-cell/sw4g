const users = [
  { name: "Ірина", email: "iryna@example.com", age: 24 },
  { name: "Максим", email: "maksym@example.com", age: 31 },
  { name: "Софія", email: "sofiya@example.com", age: 19 },
];

for (const { name, email, age } of users) {
  console.log(`Ім'я: ${name}, Email: ${email}, Вік: ${age}`);
}