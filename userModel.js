const db = require ('../config/mysql');

(async function createTable(){
 try {
    const promisedb = db.promise();

    // user //
    await promisedb.query(`
    CREATE TABLE IF NOT EXISTS users (
   user_id INT AUTO_INCREMENT  PRIMARY KEY,
   user_name VARCHAR(255)NOT NULL,
   user_email VARCHAR(255)NOT NULL UNIQUE,
   user_phone VARCHAR(255),
   password VARCHAR(255),
   role VARCHAR(20) DEFAULT 'user',
   is_verified TINYINT(1) DEFAULT 0,
   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   ) ENGINE=InnoDB;
     `);
     console.log('MYSQL table ensure');

 }catch (err) {
 console.error('error creating mysql', err)

 }
})();

module.exports = {};
