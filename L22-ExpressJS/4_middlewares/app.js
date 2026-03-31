const express = require('express');
const app = express();
const path = require('path');

//Middleware : will load all files inside the folder to site

app.use(function(req,res,next){
    console.log("running middleware 1")
    next();
})

app.use(function(req,res,next){
    console.log("running middleware 2")
    next();
})
//middlewares run on every request eg. checking if the client is logged in
app.get('/test',(req,res)=>{
    res.send("Testing Route")
})

// Path start match
// Will run for: /greet, /greet/hello, /greet/abc/def/..../xyz
// Will not run for: /greet-hello, /greethello
app.use('/greet', function (req, res, next) {
    console.log("Running middleware-3")
    next();
})



app.get('/',(req,res)=>{
    res.send("Get waali final statementssss")
})

app.listen(4445,()=>{
    console.log("http://localhost:4445")
})