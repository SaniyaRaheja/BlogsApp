const Post=require("../models/post")

exports.createPost=async(req,res)=>{
    try{
        const {title,body}=req.body;
        const newPost= await new Post({title,body})

        await newPost.save()

        res.status(200).json({
            success:true,
            data:newPost,
            message:"Post Created SuccessFully"

        })
    }
    catch(error){
        res.status.json(500).json({
            success:false,
            data:"Post Creation Failed",
            message:"Post Creation Failed"
        })
    }
}

exports.getAllPost=async(req,res)=>{
    try{
        const Posts= await Post.find({})
        res.status(200).json({
            data:Posts,
            success:true,
            message:"All Post Fetched"
        })
    }
    catch(error){
        res.status(500).json({
            data:"Request Failed",
            success:true,
            message:"Request Failed"
        })

    }
}

exports.getPostById=async(req,res)=>{
    try{
        const id=req.params.id;
        const post= await Post.findById(id)
        res.status(200).json({
            success:true,
            data:post,
            message:"Particular Post Fetched"
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            data:"Particular Post Fetching Request Failed",
            message:"Particular Post Fetching Request Failed"
        })
    }
}