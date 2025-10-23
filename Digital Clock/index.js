function clock(){
var monthNames = [  "Ianuarie","Februarie", "Martie","Aprilie", "Mai",
  "Iunie","Iulie","August","Septembrie","Octombrie","Noiembrie","Decembrie" ]
  var dayNames = [  "Duminică", "Luni","Marți", "Miercuri",
  "Joi","Vineri","Sâmbătă"];

// Obține data curentă
  var today = new Date();

// Construiește string-ul pentru afișare
 const dataCompleta = dayNames[today.getDay()] + ", " + 
                     today.getDate() + " " + 
                     monthNames[today.getMonth()] + " " + 
                     today.getFullYear();

var h = today.getHours();
var m = today.getMinutes();
var s = today.getSeconds();
var day =h<11 ? 'AM': 'PM';

h = h<10? '0'+h: h;
m = m<10? '0'+m: m;
s = s<10? '0'+s: s;

document.getElementById('hours').innerHTML = h;
document.getElementById('min').innerHTML = m;
document.getElementById('sec').innerHTML = s;

 // Afișează în elementul cu id="Date"                    
}var inter = setInterval(clock,400);