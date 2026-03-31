const express = require('express');
const app = express();
const path = require('path');

 app.get('/', (req,res)=>{
    
    //res.sendFile("/C:/Users/Tanish Dhingra/Desktop/CodingBlocks/WebDev-LV-15Jan25/L22-ExpressJS/2_SendingFiles/index.html")
    res.sendFile(path.resolve(__dirname,'index.html'));
    console.log(__dirname)
});
//every inclusion of script or css a new req is sent to server

app.get('/style.css',(req,res)=>{
    res.sendFile(path.resolve(__dirname,'style.css'))
})


app.listen(4444,()=>{
    console.log("http://localhost:4444")
})