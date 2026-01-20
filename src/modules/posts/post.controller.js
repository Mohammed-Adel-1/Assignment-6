import { Router } from "express";
import { createPost, deletePost, retrievePosts, retrievePostsAndCountComments } from "./post.service.js";
const postRouter = Router();



postRouter.post("/", createPost);

postRouter.delete("/:postId", deletePost);

postRouter.get("/details", retrievePosts);

postRouter.get("/comment-count", retrievePostsAndCountComments);






export default postRouter;