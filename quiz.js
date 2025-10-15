function checkAnswer() {
  const correctAnswer = "4";

  const selectedOption = document.querySelector('input[name="quiz"]:checked');
  const userAnswer = selectedOption ? selectedOption.value : "";

  const feedbackEl = document.getElementById("feedback");

  if (userAnswer === correctAnswer) {
    feedbackEl.textContent = "Correct! Well done.";
  } else {
    feedbackEl.textContent = "That's incorrect. Try again!";
  }
}

document.addEventListener("DOMContentLoaded", function() {
  const submitBtn = document.getElementById("submit-answer");
  submitBtn.addEventListener("click", checkAnswer);
});
