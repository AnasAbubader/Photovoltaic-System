const UserModel = require("../../../model/userSchema");
const bcryptjs = require("bcryptjs");

const Signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashpass = await bcryptjs.hash(password, 10);
    const userObj = {
      ...req.body,
      password: hashpass,
    };

    await UserModel.create(userObj);
    return res.status(201).json({ message: "success" });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = Signup;
