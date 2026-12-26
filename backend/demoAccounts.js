const bcrypt = require("bcryptjs");
const User = require("./models/User");

// Public demo accounts: never use these credentials for private accounts.
async function seedDemoAccounts() {
  for (const number of [1, 2]) {
    const email = `demo${number}@chitchat.com`;
    const existing = await User.findOne({ email });
    if (existing) continue; // Never overwrite an existing account.
    try {
      await User.create({
        name: `Demo User ${number}`,
        email,
        password: await bcrypt.hash("Demo@123", 10)
      });
    } catch (error) {
      if (error.code !== 11000) throw error; // Another instance may have seeded it.
    }
  }
}
module.exports = seedDemoAccounts;
