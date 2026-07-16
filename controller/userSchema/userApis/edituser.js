const UserModel = require("../../../model/userSchema");

const edituser = async (req, res) => {
  try {
    const userId = req.params.id || req.user?.id || req.body.decoded?.id;
    const updates = req.body;

    const user = await UserModel.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "success", user });
  } catch (error) {
    console.error("Edit user error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = edituser;
