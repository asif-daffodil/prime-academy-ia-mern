const path = require("path")
const fs = require("fs")
const http = require("http")

const { myFunc, yourFunc } = require("./demoFunc");

// console.log(__dirname, __filename)
console.log(myFunc())
console.log(yourFunc())

fs.readFile("./text.txt", "utf8", (err, data) => {
    console.log(data)
})

fs.writeFile("./demo.txt", "demo text", err => {
    if (err) {
        console.log(err)
        return
    }
    fs.readFile("./demo.txt", "utf8", (err, data) => {
        console.log(data)
    })
})

const demoPath = path.join(__dirname, "demo.txt");
console.log(demoPath);

http.createServer((req, res) => {
    res.writeHead(200, { "content-type" : "text/html" })
    res.end("Server is running")
}).listen("5000")