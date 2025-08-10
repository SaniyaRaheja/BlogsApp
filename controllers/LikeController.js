const Like=require("../models/like")
const Post= require("../models/post")

exports.createLike=async(req,res)=>{
    try{
        const {post,user}=req.body
        const NewLike=new Like({user,post})
        const SavedLike=await NewLike.save()


        const UpdatedPost= await Post.findByIdAndUpdate(post,{$push:{likes:SavedLike._id}},{new:true}).populate("likes")
        res.status(200).json({
            data:UpdatedPost,
            message:"Like Added Successfully",
            success:true
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            data:"Like Creation Failed",
            message:"Like Creation Failed"
        })
    }
}

exports.unlikePost=async(req,res)=>{
    try{
        const {post,like}=req.body;
        const deletedLike=await Like.findOneAndDelete({_id:like,post:post})
        const UpdatedPost=Post.findByIdAndUpdate(post,{$pull:{likes:deletedLike._id}},{new:true}).populate("likes")
        res.status(200).json({
            success:true,
            data:UpdatedPost,
            message:"Like Removed Successfully"
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            data:"Error while unliking post",
            message:"Error while unliking post"
        })
    }
}