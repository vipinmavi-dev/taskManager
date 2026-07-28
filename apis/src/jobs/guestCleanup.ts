import cron from "node-cron";
import { Op } from "sequelize";
import Task from "../model/sequelize_list"; // Adjust the path as needed

cron.schedule("0 0 * * *", async () => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const deletedCount = await Task.destroy({
      where: {
        isGuest: true,
        lastSeen: {
          [Op.lt]: sevenDaysAgo,
        },
      },
    });

    console.log(
      `[Guest Cleanup] Deleted ${deletedCount} inactive guest users.`
    );
  } catch (error) {
    console.error("[Guest Cleanup] Error:", error);
  }
});