const hamburger = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', function () {
   navLinks.classList.toggle('show-links');

})