import { sendError, sendSuccess } from "../utils/response.js";
import { compareSync, genSaltSync, hashSync } from "bcrypt";
import { generateToken } from "../utils/token.js";
import user from "../models/user.js";

export const signup = async (req, res) => {
  try {
    let { firstName, userName, email, password, cPassword } = req.body;

    email = email?.toLowerCase();
    userName = userName?.toLowerCase();

    if (!firstName || !userName || !email || !password || !cPassword) {
      return res
        .status(400)
        .json(sendError({ status: false, message: "All fields are required" }));
    }

    const existingEmail = await user.findOne({ email });
    const existingUsername = await user.findOne({ userName });

    if (existingEmail)
      return res
        .status(400)
        .json(sendError({ status: false, message: "Email already registered" }));
    if (existingUsername)
      return res
        .status(400)
        .json(sendError({ status: false, message: "Username already exists" }));

    if (password !== cPassword)
      return res
        .status(400)
        .json(sendError({ status: false, message: "Passwords do not match" }));

    if (password.length < 8)
      return res
        .status(400)
        .json(sendError({ status: false, message: "Password must be at least 8 characters" }));

    const salt = genSaltSync(10);
    const hashedPassword = hashSync(password, salt);

    const newUser = new user({ firstName, userName, email, password: hashedPassword });
    const savedUser = await newUser.save();
    savedUser.password = undefined;

    const token = generateToken({ data: savedUser });

    res.status(200).json(
      sendSuccess({
        status: true,
        message: "User registered successfully",
        data: savedUser,
        token,
      })
    );
  } catch (err) {
    console.log(err);
    res.status(500).json(sendError({ status: false, message: "Internal server error" }));
  }
};

export const login = async (req, res) => {
  try {
    let { email, password } = req.body;
    email = email?.toLowerCase();

    const userData = await user.findOne({ email });
    if (!userData)
      return res.status(400).json(sendError({ status: false, message: "User not found" }));

    const isValid = compareSync(password, userData.password);
    if (!isValid)
      return res
        .status(400)
        .json(sendError({ status: false, message: "Invalid credentials" }));

    const userObj = userData.toObject();
delete userObj.password;
    const token = generateToken({ data: userData });

    res.status(200).json(
      sendSuccess({
        status: true,
        message: "Login successful",
        data: userObj,
        token,
      })
    );
    console.log("Login Response:", userData);
  } catch (err) {
    console.log(err);
    res.status(500).json(sendError({ status: false, message: "Internal server error" }));
  }
};
