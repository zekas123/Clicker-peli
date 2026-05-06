let count = 0;
const scoreElement = document.getElementById('score');
const badger = document.getElementById('honey-badger');
const message = document.getElementById('message');

const medoet1 = "pictures/medoed1.png";
const medoet2 = "pictures/medoed2.png"; 
const medoet3 = "pictures/medoed3.png";
const medoet4 = "pictures/medoed4.png";
const medoet5 = "pictures/medoed5.png";
const medoet6 = "pictures/medoed6.png";
const medoet7 = "pictures/medoed7.png";
const medoet8 = "pictures/medoed8.png";
badger.src = medoet1;



badger.addEventListener('click', () => {
    count++;
    scoreElement.textContent = count;

  
   if (count < 10) {
    badger.src = medoet1;
} else if (count < 20) {
    badger.src = medoet2;
} else if (count < 30) {
    badger.src = medoet3;
} else if (count < 35) {
    badger.src = medoet4;
} else if (count < 40) { 
    badger.src = medoet5;
} else if (count < 45) {
    badger.src = medoet6;
} else if (count < 50) {
    badger.src = medoet7;
} else {
    badger.src = medoet8;
}


});