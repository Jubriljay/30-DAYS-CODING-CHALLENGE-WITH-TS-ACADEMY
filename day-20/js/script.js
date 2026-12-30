
console.log("Hello, JavaScript!");

const fullName = "AbdulKabir Jubril";
let age = 22;
const isStudent = true;

console.log(typeof fullName);  
console.log(typeof age);   
console.log(typeof isStudent); 

const profileMessage = `Hi, I am ${fullName}, I am ${age} years old, and student status is ${isStudent}.`;
console.log(profileMessage);

const currentYear = 2026;
const estimatedBirthYear = currentYear - age;
const daysInWeek = 7;
const sampleDays = 20;
const remainderDays = sampleDays % daysInWeek;

console.log("Estimated birth year:", estimatedBirthYear);
console.log("Sum check:", age + 5);
console.log("Double age:", age * 2);
console.log("Half age:", age / 2);
console.log("20 mod 7 remainder:", remainderDays);

age = age + 1;
console.log("Age next year:", age);