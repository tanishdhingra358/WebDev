const express = require('express')
const app = express();
const port = 4444;

app.get('/',(req,res)=>{
    res.send("Hello World")
})

//getting data through query parameter
app.get('/greet',(req,res)=>{
    const name = req.query.name;
    res.send(`Welcome to the app,${name}`);
})

//http://localhost:4444/greet/kartik   isme we put the name directly 
app.get('/greet/:name',(req,res)=>{//param hamne hi laga diya so that the user doesn't have to
    const name = req.params.name;
    res.send(`Welcome to the site ${name}`)
})


app.listen(port,()=>{
    console.log("http://localhost:"+port);
});