const jwt = require("jsonwebtoken");

const authToken = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  jwt.verify(token, process.env.SECRET_KEY, (error, data) => {
    if (error) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    req.user = data;
    req.body.decoded = data;
    next();
  });
};

module.exports = authToken;
