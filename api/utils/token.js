import dotenv from "dotenv";
import pkg from "jsonwebtoken";
const { sign, verify } = pkg;

dotenv.config();

export const generateToken = ({ data, expiresIn = "24h" }) => {
  return sign(
    { data: { _id: data._id, email: data.email } },
    process.env.JWT,
    { expiresIn }
  );
};

export const verifyToken = (token) => {
  try {
    return verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return null;
  }
};
