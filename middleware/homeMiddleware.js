const jwt = require('jsonwebtoken');
function check (req,res,next){
    let token = req.headers.authorization;

  jwt.verify(token, 'abcdefg',function(err, decoded){

      console.log(decoded)
    if(!err){
        next();
    }
  });

    // if (pass == 123456){
    //     next();
    // }else{
    //     res.send("who are you?");
        
    // }
    
//    next();    
}

module.exports = check;