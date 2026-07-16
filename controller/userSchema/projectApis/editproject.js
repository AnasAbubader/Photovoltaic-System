const UserModel = require("../../../model/userSchema");

const editproject = async (req, res) => {
  try {
    const userId = req.params.id || req.user?.id || req.body.decoded?.id;
    const data = await UserModel.findByIdAndUpdate(userId, req.body, {
      new: true,
      runValidators: true,
    });

    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "success", data: data.projects });
  } catch (error) {
    console.error("Edit project error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = editproject;
