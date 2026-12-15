// console.log("Hello, World!");
// const fs = require('fs');
// fs.writeFileSync('sample.txt', 'Hello, niranjanishhh!');
// console.log('File written successfully!');
// const data=fs.readFileSync('sample.txt',);
// console.log(data);
// fs.appendFileSync('sample.txt', '\n im gooddddd!');
// console,log('File appended successfully!');
const http = require('http');//http/
const server = http.createServer((req,res)=>{ 
    res.write("hello ,world ");
    res.end();
});
server.listen(3000,()=>{
    console.log("server is running on port 3000");
});



