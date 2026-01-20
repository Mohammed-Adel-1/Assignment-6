import { Op } from "sequelize";
import { commentModel } from "../../DB/models/comment.model.js";
import { userModel } from "../../DB/models/user.model.js";
import { postModel } from "../../DB/models/post.model.js";

export const bulkCreateComments = async (req, res, next) => {
  try {
    const comments = req.body;

    if (!Array.isArray(comments) || comments.length === 0) {
      return res
        .status(400)
        .json({ message: "comments must be a non-empty array" });
    }

    const createComments = await commentModel.bulkCreate(comments);

    res.status(200).json({ message: "comments created" });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const updateComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    if (!userId || !content) {
      return res
        .status(400)
        .json({ message: "userId and content are required" });
    }

    const [updatedRows] = await commentModel.update(
      { content },
      {
        where: {
          id: commentId,
          userId: userId,
        },
      },
    );

    if (updatedRows === 0) {
      return res
        .status(403)
        .json({ message: "Comment not found or you are not authorized" });
    }

    res.status(200).json({ message: "comment updated" });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const findOrCreateComment = async (req, res, next) => {
  try {
    const { postId, userId, content } = req.body;

    const comment = await commentModel.findOrCreate({
      where: {
        userId: userId,
        postId: postId,
        content: content,
      },
    });

    comment[1]
      ? res.status(200).json({ message: "done creation", comment: comment[0] })
      : res.status(200).json({ message: "Found", comment: comment[0] });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};
export const searchComment = async (req, res, next) => {
  try {
    const { word } = req.query;

    const comments = await commentModel.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });

    if (comments.count === 0) {
      return res.status(404).json({ message: "No comments" });
    }

    res.status(200).json({ message: "Found", comments });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const getRecentComments = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const comments = await commentModel.findAll({
      where: { postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    if (comments.length === 0) {
      return res.status(404).json({ message: "No comments" });
    }

    res.status(200).json({ message: "Found", comments });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const getSpecificComment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const comment = await commentModel.findByPk(id, {
      include: [
        {
          model: user,
          attributes: ["id", "name", "email"],
        },
        {
          model: post,
          attributes: ["id", "title", "content"],
        },
      ],
    });

    if(!comment){
        return res.status(404).json({message: "comment doesn't exist"})
    }

    res.status(200).json({message: "Found", comment})

  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};
