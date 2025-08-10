const express =require('express')
const router=express.Router()

const {createComment}=require("../controllers/CommentController")
const {createPost,getAllPost,getPostById}=require("../controllers/PostController")
const {createLike, unlikePost}=require("../controllers/LikeController")

router.post("/createComment",createComment)
router.post("/createPost",createPost)
router.get("/getpost/:id",getPostById)
router.get("/getAllPosts",getAllPost)
router.post("/createLike",createLike)
router.put('/unlikePost',unlikePost)

module.exports=router
