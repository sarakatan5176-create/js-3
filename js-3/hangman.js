//ב
let word = "Apple";
let hiddenWord = "";
let wrong = 0;

function start(){
hiddenWord = "_".repeat(word.length);
render();
}
function renderWord(){
let displayWord = hiddenWord.split("").join(" ");
document.body.innerHTML += `<p dir="ltr">${displayWord}</p>`;}
function renderImage (){
document.body.innerHTML += `<img src="images/${wrong}.svg">`;
}
function renderKeyboard(){
let first = "A".charCodeAt(0);
let last = "Z".charCodeAt(0);
for (let i=first;i<=last; i++){
    let letter= String.fromCharCode(i);
    document.body.innerHTML +=`<button onclick="chooseLetter('${letter}')">${letter}</button>`;
}
}
function render(){
document.body.innerHTML = '';
renderImage();
document.body.innerHTML += `<p>Wrong guesses: ${wrong}</p>`;
if (hiddenWord!==word&&wrong<7){
    renderKeyboard();
    renderWord();
}
else{
  if(hiddenWord===word)  {
    document.body.innerHTML+= `<p> You win!!!</p>`;
    document.body.innerHTML+= `<p> The word was: ${word}</p>`;
  }
  else{
    document.body.innerHTML+= `<p> You lose...</p>`;
    document.body.innerHTML+= `<p> The word was: ${word}</p>`;
  }
}
}
function chooseLetter(letter){
let found = false;
let hiddenArray = hiddenWord.split("");
for(let i=0; i<word.length;i++){
   if (word[i].toLowerCase()===letter.toLowerCase()) {
    found=true;
hiddenArray[i] = word[i];
}
}
hiddenWord = hiddenArray.join("");
if (found === false) {
    wrong++;
}
render();
}
start();