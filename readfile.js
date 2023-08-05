/*const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
*/
var fs = require("fs");
var text = fs.readFileSync("D:/Code/words.txt", "utf-8");
var textByLine = text.split("\n")
var wordlist = []
/*for (i in textByLine) i <= textByLine.length; i++; {
    wordlist.push(text[i])
*/
var randomWord = textByLine[Math.floor(Math.random() * textByLine.length)]
console.log(randomWord)
console.log(`The length of the word is ${randomWord.length} `) 
