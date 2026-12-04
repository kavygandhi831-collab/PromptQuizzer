
// Prompt Quizzer - JavaScript Quiz Game
// Web Development Lab Assignment 4

// Quiz questions and answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "What does HTML stand for?",
        answer: "HyperText Markup Language"
    },
    {
        question: "Which language is used to add interactivity to web pages?",
        answer: "JavaScript"
    }
];


// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Welcome message
    alert("Welcome to Prompt Quizzer!");

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(
            `Question ${i + 1}: ${quizQuestions[i].question}`
        );

        // Check and normalize the answer
        if (
            userAnswer !== null &&
            userAnswer.toLowerCase().trim() ===
            quizQuestions[i].answer.toLowerCase().trim()
        ) {
            score++;
            alert("Correct!");
        } else {
            alert(
                "Incorrect! The correct answer is: " +
                quizQuestions[i].answer
            );
        }
    }

    // Display final score
    alert(
        `Quiz Over!\nYour final score is ${score} out of ${quizQuestions.length}.`
    );
}

// Start the quiz
runQuiz();
