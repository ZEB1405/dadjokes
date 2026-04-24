const jokesDiv = document.querySelector(".jokesDiv");
const generatorButton = document.querySelector(".jokesGeneratorButton");
const saveButton = document.querySelector(".saveFavoriteButton");
const favoritesList = document.querySelector(".favoritesList");

const url = "https://icanhazdadjoke.com/"; // API endpoint for fetching jokes

let timerOn = 10000;
let interval;
let favoriteJokes = []; // Array to store favorite jokes, initialized as an empty array
let jokeObject = {}; // Declare jokeObject in the global scope to be accessible in the save button event listener

// Function to start the interval for fetching jokes every 10 seconds
function startInterval() {
  interval = setInterval(generateJokes, timerOn);
}
// Asynchronous Function to fetch jokes from the API and update the DOM
async function generateJokes() {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
    });
    const joke = await response.json();
    jokesDiv.textContent = joke.joke; // Update the jokesDiv with the fetched joke text
    const currentJokeText = joke.joke; // Store the current joke text for later use when saving to favorites
    jokeObject = {
      text: currentJokeText,
      time: new Date().toLocaleTimeString(),
    };
  } catch (error) {
    console.error("Error fetching jokes:", error); // Log the error to the console for debugging purposes
    jokesDiv.textContent = "Error fetching jokes";
  } finally {
    generatorButton.removeAttribute("disabled");
  }
}

// Function to generate a random color in hexadecimal format
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

favoriteJokes.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = `[${item.time}] ${item.text}`;
});

// Initial call to fetch jokes and start the interval
generateJokes();
startInterval();
// Event listener for the generator button to fetch a new joke and reset the interval
generatorButton.addEventListener("click", function () {
  generateJokes();
  clearInterval(interval);
  startInterval();
  generatorButton.style.backgroundColor = getRandomColor(); // Change to random color on click
});

saveButton.addEventListener("click", function () {
  favoriteJokes.push(jokeObject);

  favoritesList.textContent = ""; // Clear the favorites list before re-rendering

  favoriteJokes.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `[${item.time}] ${item.text}`;
    favoritesList.appendChild(li);
  });
  console.log(favoriteJokes);
});

// Make the favoritesList scrollable if it goes over a certain height
favoritesList.style.maxHeight = "100px";
favoritesList.style.overflowY = "auto";
