const express = require("express")
const app = express()

app.get("/products",(req,res)=>{
    res.send("hello world");
})

app.post("/cart",(req,res)=>{
    res.send("add to cart");
})

app.listen(4000,()=>{
    console.log("server is running...");
})