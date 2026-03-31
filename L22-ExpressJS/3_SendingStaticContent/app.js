const express = require('express');
const app = express();
const path = require('path');

//Middleware : will load all files inside the folder to site
app.use(express.static(path.resolve(__dirname,'public')))//will also load index.html into the browser if it's in public folder

app.get('/',()=>{
    res.send("Ye nhi chalega if public folder has index.html")
})

app.listen(5555,()=>{
    console.log("http://localhost:5555")
})