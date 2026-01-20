import { Router } from "express";
import { bulkCreateComments, findOrCreateComment, getRecentComments, getSpecificComment, searchComment, updateComment } from "./commetn.service.js";
const commentRouter = Router();



commentRouter.post("/", bulkCreateComments);

commentRouter.patch("/:commentId", updateComment);

commentRouter.post("/find-or-create", findOrCreateComment);

commentRouter.get("/search", searchComment);

commentRouter.get("/newest/:postId", getRecentComments);

commentRouter.get("/details/:id", getSpecificComment);

export default commentRouter;