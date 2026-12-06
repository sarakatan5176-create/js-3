// // א1
// function capitalize(word) {
// return word.charAt(0).toUpperCase()+word.slice(1)
// }
// function reverseText(text) {
// let result = "";
//  for(let char of text)
// result = char + result;
//   return result;
// }
// function getUserName(email) {
// email = email.toLowerCase();
// let index = email.indexOf("@");
// return email.slice(0, index);
// }
// console.log(capitalize("hello"));
// console.log(reverseText("shalom"));
// console.log(getUserName("Rachel.Cohen@Mail.com"));

// א2
function randomBetween(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
let maxRoll = 0;
let minRoll = 7;
let sum = 0;
for(let i=0;i<5;i++)
{
  let roll = randomBetween(1, 6);
console.log("הטלה: " + roll);
maxRoll = Math.max(maxRoll, roll);
minRoll = Math.min(minRoll, roll);
sum = sum + roll;
}
let average = Math.round((sum / 5) * 100) / 100;
console.log("הגבוה ביותר: " + maxRoll);
console.log("הנמוך ביותר: " + minRoll);
console.log("ממוצע: " + average);