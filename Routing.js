const express = require("express")
const app = express()

app.use((req,res,next)=>{
    let token="xyzz"
    let isAuthorization = token ==="xyz"
    if(isAuthorization){
        next();
    }else{
        res.status(404).send("your token is invalid");
    }
})

app.get("/products",
    (req,res,next)=>{
    console.log("Routing 1 calling");
    next();
},
(req,res,next)=>{
    console.log("Routing 2 calling");
    res.send("2nd response");
},



)

app.listen(5000,()=>{
    console.log("server is running");
})