
const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { markCompleted, getProgressSummary } =
  require("../controllers/progress.controller");

router.post("/complete", auth, markCompleted);
router.get("/summary", auth, getProgressSummary);

module.exports = router;
