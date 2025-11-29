const { Sequelize } = require('sequelize');

const {
  MYSQL_HOST,
  MYSQL_PORT,
  MYSQL_DB,
  MYSQL_USER,
  MYSQL_PASSWORD
} = process.env;



const sequelize = new Sequelize(MYSQL_DB, MYSQL_USER, MYSQL_PASSWORD, {
  host: MYSQL_HOST || 'localhost',
  port: MYSQL_PORT || 3306,
  dialect: 'mysql',
  logging: false, // set to console.log for SQL debug
  pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
});

async function testSequelizeConnection() {
  await sequelize.authenticate();
}

module.exports = { sequelize, testSequelizeConnection };