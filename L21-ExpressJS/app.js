const express = require('express');
const app = express();
const PORT =4444;


app.get('/', function(req,res){
    res.send("Hello World ;)");
})

//close server with ctrl+c and then reopen using node app.js to update

app.get('/hello', function(req,res){
    res.send("Hello cuties ;)");//can also write inline css in it
})


// app.listen(4444);
//can also write app.listen(PORT);

app.listen(PORT,()=>{
    console.log("http://localhost:"+PORT);//will just give link too in the terminal upon execution
});

