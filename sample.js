// console.log("Hello Node JS!");

const fs = require("fs"); 

// fs.writeFileSync("sample.txt","Hello Nayana");
// console.log("file is created");

// const data = fs.readFileSync("sample.txt", "utf-8");
// console.log(data);

// fs.appendFileSync("sample.txt","/n How are you !!");
// console.log("added");

// fs.unlinkSync("sample.txt");
// console.log("deleted");

// const os = require('os');
// console.log(os.hostname());






// const http=require('http');
// const server = http.createServer((req,res)=>{
//     res.write("<h1 style='color:red;'>hellow</h1>")
//     res.end();
// })

// server.listen(5000,()=>{
//     console.log("http://localhost:5000/");
// })
 
// if(req.url =="/"){
//     res.write(fs.readFileSync("home.html","utf-8"));
//     res.end();
// }
// else if(req.url)



const http = require('http');
const fs = require("fs")
const server= http.createServer((req,res)=>{
    if(req.url=='/'){
        res.write(fs.readFileSync("home.html","utf-8"));
        res.end();
    }else if(req.url=='/about'){
        res.write(fs.readFileSync("about.html","utf-8"));
        res.end(); 
    }else{
        res.write("page not found")
        res.end();
    }
});
server.listen(5000,()=>{
    console.log("http://localhost:5000/");
});