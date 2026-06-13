const express = require("express");
 const app= express();
 app.use(express.json());
 require("./config/db");
 const bookroutes= require("./routes/bookRoute");
  app.use("/books", bookroutes);
 app.listen(3000,(req,res)=>{
    console.log("port at 3000");
 });