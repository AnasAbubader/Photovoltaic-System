const UserModel = require("../../../model/userSchema");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await UserModel.findOne({ email });

    if (!data) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const passwordMatch = await bcryptjs.compare(password, data.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign({ id: data._id }, process.env.SECRET_KEY, {
      expiresIn: 86400,
    });

    return res.status(200).json({ message: "success", token });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = login;
