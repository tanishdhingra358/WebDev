const path = require("path")
const express = require("express")
const app = express()
const PORT = 4444;


app.use(express.urlencoded())//to get data from POST req by making req.body readable
app.get('/',(req,res)=>{
    // res.send("Hello World");
    const {name} = req.query;
    console.log(name)
    res.send(`Hello ${name}`)
})

app.post('/',(req,res)=>{
    console.log(req.body);
    const {name} = req.body;
    console.log(name);
    res.send("Post request received")
})

app.put('/',(req,res)=>{
    const {name} = req.body;
    res.send(`Hello via put request ${name}`)
})

app.delete('/',(req,res)=>{
    const {name} = req.body;
    res.send(`Hello via delete request ${name}`)
})



app.listen(PORT,()=>{
    console.log('http://localhost:'+PORT)
})