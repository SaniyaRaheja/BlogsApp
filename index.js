const express=require('express')
const app=express()

require("dotenv").config();

const PORT=process.env.PORT|| 4000;
app.use(express.json())



app.get("/",(req,res)=>{
    res.send("This is my HomePage baby")
})

const blogRoutes=require("./routes/blogRoutes")
app.use("/api/v1",blogRoutes)

const dbConnect=require("./config/database")
dbConnect();

app.listen(PORT,()=>{
    console.log("Server running SuccessFully")
})
