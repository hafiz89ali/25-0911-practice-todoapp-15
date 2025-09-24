import bcrypt from "bcryptjs";
import { configDotenv } from "dotenv";

import database from "../database/connection.js";

configDotenv();

async function registerUser(req, res) {
  // get user data from client
  const username = req.body.username;
  const email = req.body.email;
  const password = req.body.password;
  const confirmPassword = req.body.confirmPassword;

  //   check all fields are present
  if (!username || !email || !password) {
    return res.status(401).json({ error: "All fields are required." });
  }

  //   check valid email
  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return res.status(401).json({ error: "Invalid email." });
  }

  //   check if password match
  if (password !== confirmPassword) {
    return res.status(401).json({ error: "Password did not match." });
  }

  // encoding password
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(password, salt);

  const insertUserSQL = `
    INSERT INTO users(username, email, password) VALUES ($1, $2, $3) RETURNING id
  `;

  try {
    const resDb = await database.query(insertUserSQL, [
      username,
      email,
      hashedPassword,
    ]);
    const userId = resDb.rows[0].userId;

    const resData = {
      message: "Register user.",
      data: {
        userId,
        username,
        email,
      },
    };
    return res.status(200).json({ resData });
  } catch (error) {
    console.error(error);
    return res.status(401).json({ error: "Server error." });
  }
}

const authController = {
  registerUser,
};

export default authController;
