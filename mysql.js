const mysql = require ("mysql2");
const db = mysql.createConnection({
    host:  'localHost',
    user:    'root',
    password:  '',
    database:  'flight_reservation_db'

});

db.connect((err) => {
   if(err) {
    console.log("connection error", err);
    return;
  }
  
  console.log("mysql connected sucessfully")
});

console.log("show databases");

module.exports = db;