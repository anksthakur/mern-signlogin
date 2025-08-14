require('dotenv').config()
const express = require('express')
 const app = express();
//  const port = 3001
const port = process.env.PORT || 3002

app.get('/',(req,res)=>{
res.send("Hello World")
})

app.get('/insta',(req,res)=>{
    res.send("Hello Instagram")
})

app.listen(port,()=>{
console.log(`app is running on ${port}`)
})