// // Get the number display
// const numberDisplay = document.querySelector('.number');

// // Get the buttons
// const decreaseBtn = document.querySelector('.decrease');
// const resetBtn = document.querySelector('.reset');
// const increaseBtn = document.querySelector('.increase');

// let count = 0;

// // When decrease button is clicked
// decreaseBtn.addEventListener('click', function() {
//     count = count - 1;  // or count--
//     numberDisplay.textContent = count;
// });

// // When increase button is clicked
// increaseBtn.addEventListener('click', function() {
//     count = count + 1;  // or count++
//     numberDisplay.textContent = count;
// });

// // When reset button is clicked
// resetBtn.addEventListener('click', function() {
//     count = 0;
//     numberDisplay.textContent = count;
// });


const display = document.querySelector('.number');
let count = 0;

document.querySelector('.decrease').onclick = () => display.textContent = --count;
document.querySelector('.reset').onclick = () => display.textContent = count = 0;
document.querySelector('.increase').onclick = () => display.textContent = ++count;