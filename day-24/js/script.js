
const heading = document.querySelector("#main-title");
const paragraph = document.querySelector("#description");
const button = document.querySelector("#mood-btn");
const list = document.querySelector("#task-list");
const image = document.querySelector("#preview-img");


heading.textContent = "DOM Updated by JavaScript";
paragraph.textContent = "Text, classes, attributes, and list items were updated live.";


heading.style.color = "teal";
heading.classList.add("highlight");

heading.classList.toggle("highlight"); 
heading.classList.toggle("highlight"); 
heading.classList.remove("highlight"); 
heading.classList.add("highlight");   
image.src = "https://placehold.co/320x160/0f766e/ffffff?text=After+DOM";
image.setAttribute("alt", "Updated preview image after DOM manipulation");

const items = ["Select nodes", "Toggle classes", "Append elements"];
for (const text of items) {
  const li = document.createElement("li");
  li.textContent = text;
  list.append(li);
}

const moods = [
  { label: "Calm Mode", className: "mood-calm", title: "Mood: Calm" },
  { label: "Focus Mode", className: "mood-focus", title: "Mood: Focus" },
  { label: "Default Mode", className: "", title: "Mood: Default" }
];
let moodIndex = 0;

function applyNextMood() {
  document.body.classList.remove("mood-calm", "mood-focus");
  const current = moods[moodIndex % moods.length];
  if (current.className) {
    document.body.classList.add(current.className);
  }
  heading.textContent = current.title;
  button.textContent = `Next: ${moods[(moodIndex + 1) % moods.length].label}`;
  moodIndex++;
}

applyNextMood();