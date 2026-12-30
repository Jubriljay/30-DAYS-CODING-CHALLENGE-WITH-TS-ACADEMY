
function greet(name = "friend") {
  console.log(`Hello, ${name}!`);
}

greet("Jay");
greet("Alex");
greet(); 


function add(a, b) {
  return a + b;
}

const sumResult = add(15, 25);
console.log("Sum (function declaration):", sumResult);

const addArrow = (a, b) => a + b;
console.log("Sum (arrow function):", addArrow(15, 25));

function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

console.log("5000 with 10% off:", calculateDiscount(5000, 10)); 

function isAdult(age) {
  return age >= 18;
}

const userAge = 17;
if (isAdult(userAge)) {
  console.log(`Age ${userAge}: Adult access granted.`);
} else {
  console.log(`Age ${userAge}: Underage.`);
}

function scopeDemo() {
  const secretNote = "Only visible inside scopeDemo";
  console.log("Inside function:", secretNote);
}

scopeDemo();