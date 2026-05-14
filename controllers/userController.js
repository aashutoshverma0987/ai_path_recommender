const User = require("../models/User");

exports.updateProfile = async (req, res) => {

  const { skills, interests } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { skills, interests },
    { new: true }
  );

  res.json(user);
};