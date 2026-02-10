
const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({
  title: String,
  level: { type: String, enum: ["Easy", "Medium", "Tough"] },
  youtubeLink: String,
  practiceLink: String,
  articleLink: String
});

const topicSchema = new mongoose.Schema({
  chapterName: String,
  problems: [problemSchema]
});

module.exports = mongoose.model("Topic", topicSchema);
