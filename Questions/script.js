const buttons = document.querySelectorAll(".question-btn");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const question = button.parentElement.parentElement; // article.question
    const answer = question.querySelector(".question-text");

    const isOpen = answer.classList.contains("show-text");

    const allAnswers = document.querySelectorAll(".question-text");
    allAnswers.forEach(function (item) {
      item.classList.remove("show-text");
    });
    if (!isOpen) {
      answer.classList.add("show-text");
    }
  });
});
