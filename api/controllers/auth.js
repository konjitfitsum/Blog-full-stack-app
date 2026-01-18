import db from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = (req, res) => {
  console.log("👉 REGISTER HIT");
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json("All fields are required");
  }

  const q = "SELECT * FROM user_table WHERE email = ? OR username = ?";

  db.query(q, [email, username], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length) return res.status(409).json("User already exists");

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const insertQ =
      "INSERT INTO user_table (`username`, `email`, `password`) VALUES (?)";

    const values = [username, email, hash];

    db.query(insertQ, [values], (err, data) => {
      if (err) return res.status(500).json(err);
      return res.status(201).json("User created successfully");
    });
  });
};

export const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json("Missing credentials");
  }

  const q = "SELECT * FROM user_table WHERE username = ?";

  db.query(q, [username], (err, data) => {
    if (err) return res.status(500).json(err);
    if (!data.length) return res.status(404).json("User not found");

    const isPasswordCorrect = bcrypt.compareSync(password, data[0].password);

    if (!isPasswordCorrect) {
      return res.status(400).json("Wrong username or password");
    }

    const token = jwt.sign({ id: data[0].id }, "jwt");

    const { password: pwd, ...other } = data[0];

    res
      .cookie("access_token", token, { httpOnly: true })
      .status(200)
      .json(other);
  });
};

export const logout = (req, res) => {
  res.send("this is from controller");
};
