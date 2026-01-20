import { postModel } from "./post.model.js";
import { userModel } from "./user.model.js";
import { commentModel } from "./comment.model.js";

// ------------------
// User ↔ Post
// ------------------
userModel.hasMany(postModel, { foreignKey: "userId", as: "posts" }); // كل يوزر له بوستات
postModel.belongsTo(userModel, { foreignKey: "userId", as: "user" }); // كل بوست له يوزر

// ------------------
// User ↔ Comment
// ------------------
userModel.hasMany(commentModel, { foreignKey: "userId", as: "comments" }); // كل يوزر له تعليقات
commentModel.belongsTo(userModel, { foreignKey: "userId", as: "user" }); // كل تعليق له يوزر

// ------------------
// Post ↔ Comment
// ------------------
postModel.hasMany(commentModel, { foreignKey: "postId", as: "comments" }); // كل بوست له تعليقات
commentModel.belongsTo(postModel, { foreignKey: "postId", as: "post" }); // كل تعليق تابع لبوست
