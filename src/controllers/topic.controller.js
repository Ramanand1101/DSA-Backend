
const Topic = require("../models/Topic");

exports.createTopic = async (req, res) => {
  const topic = await Topic.create(req.body);
  res.json(topic);
};

exports.getTopics = async (req, res) => {
  res.json(await Topic.find());
};
