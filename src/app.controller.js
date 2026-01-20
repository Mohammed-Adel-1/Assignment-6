import { checkConnectionDB, checkSyncDB } from "./DB/connectionDB.js";
import express from "express";
import userRouter from "./modules/user/user.controller.js";
import postRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";
const app = express();
const port = 3000;




const bootstrap = () => {
    app.use(express.json());

    checkConnectionDB();
    checkSyncDB();
    app.get("{/}", (req, res, next) => {
        res.status(200).json({message: "Hello on my app"});
    });

    app.use("/users", userRouter);
    app.use("/posts", postRouter);
    app.use("/comments", commentRouter);
    app.use("{/*demo}", (req, res, next) => {
        res.status(404).json({message: "Page not found"});
    });

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}

export default bootstrap