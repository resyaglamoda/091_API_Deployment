const db = require("../models");

async function connectionDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log("Database connection established successfully.");

        await db.sequelize.sync();
        console.log("Database synchronized successfully.");

    } catch (err) {
        console.error("Unable to connect to the database:", err.message);
        throw err;
    }
}

module.exports = connectionDatabase;