const jwt = require('jsonwebtoken');

let homeController = (req, res) => {

   let token = jwt.sign({data: "nodejs"},"abcdefg",{
        expiresIn : '1m'
    });
     
    console.log(token);
    
    
    // res.json("Hello World");
}

module.exports =  homeController