// const http = require("http"); // importing the http module

// const fs = require("fs"); // importing the file system module
//  const url = require("url"); // importing the url module
// const express = require("express"); // importing the express module



// const app = express(); // creating an express app

// app.get("/", (req, res) => {
//   res.send("Welcome home page");
// });

// app.get("/about", (req, res) => {
//   res.send("Welcome to the about page");
// });


// app.get("/contact", (req, res) => {
//   const name = req.query.name;
//   res.send("Welcome to the contact page " + name);
// });




// const myserver = http.createServer((req,res) => {   

//   const log = `${Date.now()}: ${req.url}  ${req.method} new request received\n`; // creating a log
//   const myUrl = url.parse(req.url, true); // getting the url from the request
//   fs.appendFile("log.txt", log, (err, data) => {
//     //appending the log to a file name log.txt

//     switch (
//       myUrl.pathname //switch case to check the url pathname
//     ) {
//       case "/":
//         if (req.method === "GET") res.end("Welcome home page");
//         break;
//       case "/about":
//         if (req.method === "GET") res.end("Welcome to the about page");
//         break;
//       case "/contact":
//         const name = myUrl.query.name; // getting the name from the query string
//         res.end("Welcome to the contact page " + name);
//         break;
//       default:
//         res.end("404 page not found");
//     }
//   });
//  });

// myserver.listen(4000, () => {
//   console.log("server started! @4000");
// });
