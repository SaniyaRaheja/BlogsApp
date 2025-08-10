const mongoose=require('mongoose')
require("dotenv").config()
const DATABASE_URL=process.env.DATABASE_URL
const dbConnect=()=>{
    mongoose.connect(DATABASE_URL,{
        useNewUrlParser:true,
        useUnifiedTopology:true
    })
    .then(()=>console.log("DB Connected Successfully"))
    .catch((error)=>{
        console.log("DB Connection Failed")
        console.log(error)
        process.exit(1)
    })
}
module.exports=dbConnect;