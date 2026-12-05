// א1
function capitalize(word) {
return word.charAt(0).toUpperCase()+word.slice(1)
}
function reverseText(text) {
let result = "";
 for(let char of text)
result = char + result;
  return result;
}
function getUserName(email) {
email = email.toLowerCase();
let index = email.indexOf("@");
return email.slice(0, index);
}
console.log(capitalize("hello"));
console.log(reverseText("shalom"));
console.log(getUserName("Rachel.Cohen@Mail.com"));
