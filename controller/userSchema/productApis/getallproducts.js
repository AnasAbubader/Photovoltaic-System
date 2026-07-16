const UserModel = require("../../../model/userSchema");

const getallproducts = async (req, res) => {
  try {
    const data = await UserModel.find({});
    return res.status(200).json({ message: "success", data });
  } catch (error) {
    console.error("Get all products error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = getallproducts;
