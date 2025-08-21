import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.SECRET_KEY;
const TOKEN_EXPIRATION = process.env.TOKEN_EXPIRATION || "1m";
const TOKEN_PAYLOAD = JSON.parse(process.env.TOKEN_PAYLOAD || "{}");
const TOKEN_SUBJECT = process.env.TOKEN_SUBJECT || "";

const options = {
  expiresIn: TOKEN_EXPIRATION,
  subject: TOKEN_SUBJECT,
};

function generateToken(payload, secret, options) {
  try {
    const token = jwt.sign(payload, secret, options);

    return token;
  } catch (error) {
    console.error("Error generating token:", error.message);

    return null;
  }
}

const token = generateToken(TOKEN_PAYLOAD, SECRET_KEY, options);

if (token) {
  console.log("Generated JWT:", token);

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    console.log("\nDecoded Payload:", decoded);
  } catch (error) {
    console.error("Error verifying token:", error.message);
  }
}
