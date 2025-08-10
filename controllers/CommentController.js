const Comment=require("../models/comment")
const Post=require("../models/post")
exports.createComment=async(req,res)=>{

   try{
        
        const {user,body,post} = req.body
        

        const NewComment=await Comment.create({user,body,post})

        const UpdatedPost=await Post.findByIdAndUpdate(post,{$push:{comments:NewComment._id}},{new:true})
                        .populate("comments")
        res.status(200).json({
            success:true,
            data:UpdatedPost,
            message:"Comment Added SuccessFully"
        })
   }
   catch(error){
        res.status(500).json({
            success:false,
            data:"Comment Addition Failed",
            message:"Comment Addition Failed"
        })
   }

}