import { userModel } from "../../DB/models/user.model.js";

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const emailExist = await userModel.findOne({ where: { email } });

    if (emailExist) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const user = await userModel.create({ name, email, password, role });

    res.status(201).json({ message: "Done creation", user });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const createOrUpdtaeUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const { id } = req.params;

    const user = await userModel.upsert(
      { id, name, email, password, role },
      { validate: false },
    );

    user[1]
      ? res.status(201).json({ message: "Done creation", user })
      : res.status(201).json({ message: "Done update", user });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const getUserByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;

    const user = await userModel.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ message: "Email doesn't exist" });
    }

    return res.status(201).json({ message: "User found", user });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const {id} = req.params;

    const user = await userModel.findByPk(id, {
      attributes: { exclude: ["role"] }
    });

    if (!user) {
      return res.status(404).json({ message: "User doesn't exist" });
    }

    return res.status(201).json({ message: "User found", user });
  } catch (error) {
    res.status(400).json({ message: error.message, stack: error.stack });
  }
};
