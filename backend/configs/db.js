// db/db.js
const mysql = require('mysql');

const connexion = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'taskflow'
});

module.exports = connexion;
