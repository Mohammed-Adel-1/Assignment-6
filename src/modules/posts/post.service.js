import { commentModel } from "../../DB/models/comment.model.js";
import { postModel } from "../../DB/models/post.model.js";

export const createPost = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;

    const post = await postModel.create({ title, content, userId });

    res.status(201).json({ message: "Done creation", post });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const {postId} = req.params;
    const {userId} = req.body;

    const post = await postModel.findByPk(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    };

    if (post.userId !== userId) {
      return res.status(403).json({ message: "You are not authorized to delete this post" });
    }

    await post.destroy();
    return res.status(200).json({ message: "Post deleted successfully" });

  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const retrievePosts = async (req, res, next) => {
  try {
    const posts = await postModel.findAll({
      attributes: ["id", "title"],

      include: [
        {
          model: user,
          attributes: ["id", "name"],
        },
        {
          model: comment,
          attributes: ["id", "content"],
        },
      ],
    });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const retrievePostsAndCountComments = async (req, res, next) => {
  const posts = await postModel.findAll({
    attributes: ["id", "title"],
  })
};


