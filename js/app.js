// const user = {
//   hobby: "ski",
//   premium: true,
// };

// user.hobby = "skydiving";
// user.premium = false;
// console.log(user);

// const keys = Object.keys(user);
// console.log(keys);

// for (const keyName of keys) {
//   console.log(`${keyName}: ${user[keyName]}`);
// }

// function countProps(obj) {
//   return Object.values(obj).length;
// }
// console.log(countProps(user));

// const Employees = {
//   Олександр: 12,
//   Марія: 8,
//   Дмитро: 15,
//   Олена: 6,
//   Андрій: 20,
// };

// function findBestEmployee(employees) {
//   const names = Object.keys(employees);
//   let bestEmployee = "";
//   let maxTasks = 0;

//   for (let i = 0; i < names.length; i++) {
//     const name = names[i];
//     const tasks = employees[name];

//     if (tasks > maxTasks) {
//       maxTasks = tasks;
//       bestEmployee = name;
//     }
//   }

//   return bestEmployee;
// }
// console.log(findBestEmployee(Employees));

// function countTotalSalary(employees) {
//   let totalSalary = 0;

//   const salaries = Object.values(employees);

//   for (const salary of salaries) {
//     totalSalary += salary;
//   }

//   return totalSalary;
// }

// console.log(countTotalSalary(Employees));

// const users = [
//   { name: "Олексій", role: "admin" },
//   { name: "Марія", role: "user" },
//   { name: "Іван", role: "guest" },
// ];

// function getAllPropValues(arr, prop) {
//   const values = [];

//   for (const item of arr) {
//     if (prop in item) {
//       values.push(item[prop]);
//     }
//   }

//   return values;
// }

// console.log(getAllPropValues(users, "role"));

// const products = [
//   { name: "Apple", price: 30, quantity: 3 },
//   { name: "Banana", price: 20, quantity: 10 },
//   { name: "Orange", price: 45, quantity: 8 },
// ];

// function calculateTotalPrice(allProducts, productName) {
//   for (const product of allProducts) {
//     if (product.name === productName) {
//       return product.price * product.quantity;
//     }
//   }

//   return `Продукт "${productName}" не знайдено у списку.`;
// }

// console.log(calculateTotalPrice(products, "Banana"));
// console.log(calculateTotalPrice(products, "Orange"));
// console.log(calculateTotalPrice(products, "Ananas"));
// console.log(calculateTotalPrice(products, "Apple"));

// Homework 13

// const user = {
//   hobby: "ski",
//   premium: true,
// };

// user.hobby = "skydiving";
// user.premium = false;
// console.log(user);

// const keys = Object.keys(user);
// console.log(keys);

// for (const keyName of keys) {
//   console.log(`${keyName}: ${user[keyName]}`);
// }

// function countProps(obj) {
//   return Object.values(obj).length;
// }
// console.log(countProps(user));

// const Employees = {
//   Олександр: 12,
//   Марія: 8,
//   Дмитро: 15,
//   Олена: 6,
//   Андрій: 20,
// };

// function findBestEmployee(employees) {
//   let bestEmployee = "";
//   let maxTasks = 0;

//   for (const [name, tasks] of Object.entries(employees)) {
//     if (tasks > maxTasks) {
//       maxTasks = tasks;
//       bestEmployee = name;
//     }
//   }

//   return bestEmployee;
// }
// console.log(findBestEmployee(Employees));

// const users = [
//   { name: "Олексій", role: "admin" },
//   { name: "Марія", role: "user" },
//   { name: "Іван", role: "guest" },
// ];

// function getAllPropValues(arr, prop) {
//   const values = [];

//   for (const { [prop]: value } of arr) {
//     if (value !== undefined) {
//       values.push(value);
//     }
//   }

//   return values;
// }

// console.log(getAllPropValues(users, "role"));

// const products = [
//   { name: "Apple", price: 30, quantity: 3 },
//   { name: "Banana", price: 20, quantity: 10 },
//   { name: "Orange", price: 45, quantity: 8 },
// ];

// function calculateTotalPrice(allProducts, productName) {
//   for (const product of allProducts) {
//     const { name, price, quantity } = product;

//     if (name === productName) {
//       return price * quantity;
//     }
//   }

//   return `Продукт "${productName}" не знайдено у списку.`;
// }

// console.log(calculateTotalPrice(products, "Banana"));
// console.log(calculateTotalPrice(products, "Orange"));
// console.log(calculateTotalPrice(products, "Ananas"));
// console.log(calculateTotalPrice(products, "Apple"));
