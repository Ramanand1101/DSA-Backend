
const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  completedProblems: [{ type: String }]
});

module.exports = mongoose.model("Progress", progressSchema);
