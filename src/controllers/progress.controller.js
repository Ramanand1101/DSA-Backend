const Progress = require("../models/Progress");
const Topic = require("../models/Topic");

// TOGGLE SOLVED / UNSOLVED
exports.markCompleted = async (req, res) => {
  const { problemId } = req.body;

  let progress = await Progress.findOne({ userId: req.user.id });

  if (!progress) {
    progress = await Progress.create({
      userId: req.user.id,
      completedProblems: [problemId]
    });

    return res.json({ message: "Marked solved", solved: true });
  }

  const index = progress.completedProblems.indexOf(problemId);

  if (index === -1) {
    // not solved -> add
    progress.completedProblems.push(problemId);
    await progress.save();
    return res.json({ message: "Marked solved", solved: true });
  } else {
    // already solved -> remove (UNSOLVE)
    progress.completedProblems.splice(index, 1);
    await progress.save();
    return res.json({ message: "Marked unsolved", solved: false });
  }
};

// SUMMARY
exports.getProgressSummary = async (req, res) => {
  const topics = await Topic.find();
  let totalProblems = 0;
  topics.forEach(t => totalProblems += t.problems.length);

  const progress = await Progress.findOne({ userId: req.user.id });

  const completedProblems = progress ? progress.completedProblems : [];
  const completed = completedProblems.length;

  const percentage = totalProblems === 0
    ? 0
    : Math.round((completed / totalProblems) * 100);

  res.json({
    totalProblems,
    completed,
    percentage,
    completedProblems
  });
};
