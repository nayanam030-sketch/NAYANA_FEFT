console.log("Hello Node JS!");

const fs = require("fs"); 

fs.writeFileSync("welcome.txt","Hello welcome to file ");
console.log("file is created");

const data = fs.readFileSync("welcome.txt", "utf-8");
console.log(data);

fs.appendFileSync("sample.txt","/n How are you !!");
console.log("added");

// fs.unlinkSync("welcome.txt");
// console.log("deleted");