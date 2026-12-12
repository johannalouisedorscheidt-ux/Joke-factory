
// En array som innehåller våra programmeringsskämt
let jokes = [
    {
        id: 0,
        question: "Why don't programmers like nature?",
        answer: "It has too many bugs."
    },
    {
        id: 1,
        question: "How do you comfort a JavaScript developer?",
        answer: "You console them."
    },
    {
        id: 2,
        question: "Why did the CSS developer leave the restaurant?",
        answer: "Because it had no class."
    }
];

// Hämtar HTML-elementen som vi behöver
let jokeQuestion = document.getElementById("joke-question");
let jokeAnswer = document.getElementById("joke-answer");
let jokeButton = document.getElementById("joke-button");

// En funktion som väljer och visar ett slumpmässigt skämt
function showRandomJoke() {

    // Väljer ett slumpmässigt index från arrayen
    let randomIndex = Math.floor(Math.random() * jokes.length);

    // Hämtar skämtet som finns på det valda indexet
    let pickedJoke = jokes[randomIndex];

    // Visar frågan och svaret på webbsidan
    jokeQuestion.textContent = pickedJoke.question;
    jokeAnswer.textContent = pickedJoke.answer;
}

// Kör funktionen när användaren klickar på knappen
jokeButton.addEventListener("click", showRandomJoke);
