const togle = document.querySelector('.sidebar-toggle');
const overlay = document.querySelector('.sidebar-overlay');
const closeBtn = document.querySelector('.close-btn');
const sidebar = document.querySelector('.sidebar');


togle.addEventListener('click', function () {
    sidebar.classList.toggle('show-sidebar');
    overlay.classList.toggle('show-overlay');
});


function closeSideBar() {
    sidebar.classList.remove('show-sidebar');
    overlay.classList.remove('show-overlay');
};

closeBtn.addEventListener('click', closeSideBar);


overlay.addEventListener('click', closeSideBar);