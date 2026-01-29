// const http = require('node:http');

// const server = http.createServer((req,res) =>{
//     console.log(req.method);
//     console.log(req.url);

//     if(req.method == "GET" && req.url == "/home"){

//         res.writeHead(200, {'content-type' : 'text/html'});
//          res.end('<h1>Hello World</h1>');
//     }
    
    
// })

// server.listen(5000,'localhost', () =>{
//     console.log('server running'); 
// })


const express = require('express');
const homeController = require('./controllers/homeControllers');
const check = require('./middleware/homeMiddleware');
const app = express();

app.use ("/home", check, homeController);

app.listen(5000, () => {
    console.log("server running");
    
})