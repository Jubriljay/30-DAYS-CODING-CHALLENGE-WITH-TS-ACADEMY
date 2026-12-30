
let points = 10;
points += 5; 
points++;    
console.log("Points after += and ++:", points);

const sampleA = 18;
const sampleB = "18";
console.log("18 === 18:", sampleA === 18);          
console.log("18 !== 20:", sampleA !== 20);          
console.log("18 === '18':", sampleA === sampleB);   
console.log("18 > 17:", sampleA > 17);              
console.log("17 < 18:", 17 < sampleA);              
console.log("18 >= 18:", sampleA >= 18);            
console.log("17 <= 18:", 17 <= 18);              

const ageInput = prompt("Enter your age to check voting eligibility:");
if (ageInput === null || ageInput.trim() === "") {
  console.log("Voting check: No age entered.");
} else {
  const age = Number(ageInput);
  if (Number.isNaN(age)) {
    console.log("Voting check: Please enter a valid number.");
  } else if (age >= 18) {
    console.log(`Voting check: Age ${age} — You can vote.`);
  } else {
    console.log(`Voting check: Age ${age} — You are too young to vote.`);
  }
}

const scoreInput = prompt("Enter a test score (0-100):");
if (scoreInput === null || scoreInput.trim() === "") {
  console.log("Grade check: No score entered.");
} else {
  const score = Number(scoreInput);
  if (Number.isNaN(score) || score < 0 || score > 100) {
    console.log("Grade check: Enter a valid score between 0 and 100.");
  } else if (score >= 70) {
    console.log(`Score ${score}: Grade A`);
  } else if (score >= 60) {
    console.log(`Score ${score}: Grade B`);
  } else if (score >= 50) {
    console.log(`Score ${score}: Grade C`);
  } else if (score >= 45) {
    console.log(`Score ${score}: Grade D`);
  } else {
    console.log(`Score ${score}: Grade F`);
  }
}

const username = "jay";
const passwordCorrect = true;
const hasValidLogin = username === "jay" && passwordCorrect;
console.log("Login valid (&&):", hasValidLogin);

const day = "Saturday";
const isWeekend = day === "Saturday" || day === "Sunday";
console.log("Is weekend (||):", isWeekend);

let isMuted = false;
isMuted = !isMuted;
console.log("Flipped mute state (!):", isMuted);