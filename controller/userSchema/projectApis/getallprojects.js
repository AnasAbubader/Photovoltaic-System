const UserModel = require("../../../model/userSchema");

const getallprojects = async (req, res) => {
  try {
    const userId = req.params.id || req.user?.id || req.body.decoded?.id;
    const data = await UserModel.findById(userId);

    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "success", data: data.projects || [] });
  } catch (error) {
    console.error("Get all projects error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = getallprojects;
