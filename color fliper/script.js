const simplebtn = document.querySelector('.simple')
const hexbtn = document.querySelector('.hex')
const flipBtn = document.querySelector('.flip-btn')
const colorValue = document.querySelector('.color-value')

let currentmode = "hex";

function updatActiveButton() {
    // First, remove active class from both buttons
    simplebtn.classList.remove('active');
    hexbtn.classList.remove('active');

    // Then add active class to the correct button
    if (currentmode === "simple") {
        simplebtn.classList.add('active');
    } else {
        hexbtn.classList.add('active');
        
    }
    
}
updatActiveButton();
simplebtn.addEventListener('click', function(e){
    e.preventDefault();
    currentmode = "simple";
    updatActiveButton();
});

hexbtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    currentmode = "hex";
    updatActiveButton();
});


function changeBackgrounColor() {
    let newColor;
    
    if (currentmode === "simple") {
        newColor = getRandomSimpleColor();
    } else {
        newColor = getRandomHexColor();
    }
    document.body.style.background =  newColor;    
    colorValue.textContent = newColor;
}
flipBtn.addEventListener('click', function() {
    changeBackgrounColor();
});





function getRandomSimpleColor() {
    const simpleColors = ["Red", "Green", "Blue", "Yellow", "Pink", "Purple",  "Orange", "Cyan", "Brown", "White", "Black", "Gray"];
    
    // Pick one random color from the array
    const randomNumber = Math.floor(Math.random() * simpleColors.length);
        return simpleColors[randomNumber];

}





function getRandomHexColor() {
    const hexValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexColor = "#";
    
    for(let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * hexValues.length);
        hexColor += hexValues[randomIndex];
    }
    
    return hexColor;
}