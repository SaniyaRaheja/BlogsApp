const mongoose=require('mongoose')

const likeSchema=new mongoose.Schema({
    post:{
        //post model ki id ko refer karunga
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post"
    },
    user:{
        type:String,
        required:true,
    },
    


})

module.exports=mongoose.model("Like",likeSchema)