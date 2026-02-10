
const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { createTopic, getTopics } = require("../controllers/topic.controller");

router.post("/", auth, createTopic);
router.get("/", auth, getTopics);

module.exports = router;
