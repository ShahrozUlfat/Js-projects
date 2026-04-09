const modelBtn = document.querySelector('.modal-btn');
const modelOly = document.querySelector('.modal-overlay');
const closeBtn = document.querySelector('.close-btn');
const closeBtnBtm = document.querySelector('.close-modal-btn');


modelBtn.addEventListener('click', function() {
    modelOly.classList.add('open-modal');
});
  

function closeOverLay() {
    modelOly.classList.remove('open-modal');
}
closeBtn.addEventListener('click', closeOverLay);
closeBtnBtm.addEventListener('click', closeOverLay);


modelOly.addEventListener('click', function (e) {
    if (e.target === modelOly) {
        closeOverLay();
    }
})