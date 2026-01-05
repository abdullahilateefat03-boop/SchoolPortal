const cron = require("node-cron");
const { checkProbationAndWithdraw } = require("./controllers/admin/admin.controller");

// Run every day at midnight
cron.schedule("0 0 * * *", async () => {
  console.log("Running automatic probation & withdrawal check...");
  try {
    await checkProbationAndWithdraw({ body: {} }, { 
      status: () => ({ json: console.log }) // fake res object
    });
  } catch (err) {
    console.error(err);
  }
});
