
const hobbies = ["coding", "reading", "football", "gaming", "music"];
console.log("First hobby:", hobbies[0]);
console.log("Total hobbies:", hobbies.length);


hobbies.push("swimming");
const removedHobby = hobbies.pop();
console.log("Removed with pop():", removedHobby);
hobbies[2] = "tech articles";
console.log("Updated hobbies:", hobbies);

console.log("--- Numbers 1 to 10 ---");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

const tableNumber = 7;
console.log(`--- Times Table for ${tableNumber} ---`);
for (let i = 1; i <= 12; i++) {
  console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}
console.log("--- Hobbies List ---");
for (const hobby of hobbies) {
  console.log(`I enjoy ${hobby}`);
}

let countdown = 5;
while (countdown > 0) {
  console.log(countdown);
  countdown--;
}
console.log("Go!");

const scores = [12, 18, 25, 10, 15];
let total = 0;
for (const score of scores) {
  total += score;
}
console.log("Scores total:", total);