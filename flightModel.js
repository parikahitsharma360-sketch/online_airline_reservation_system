const db = require('../config/mysql');

(async function  createTable(){
    try {
        const promisedb = db.promise();

        // flight //
        await promisedb.query(`
            CREATE TABLE IF NOT EXISTS flights (
            flight_id INT AUTO_INCREMENT PRIMARY KEY,
            flight_number VARCHAR(50) NOT NULL UNIQUE,
            airline_name VARCHAR(255) NOT NULL,
            destination VARCHAR(255) NOT NULL,
            source VARCHAR(100) NOT NULL,
            total_seats INT NOT NULL CHECK (total_seats > 0),
            available_seats INT NOT NULL CHECK (available_seats >= 0),
            price DECIMAL(10,2) NOT NULL CHECK (price > 0),
            departure_time DATETIME NOT NULL,
            arrival_time DATETIME NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_route (source, destination),
            INDEX idx_departure (departure_time)
            )ENGINE=InnoDB;
           `);
            console.log('MYSQL table ensure');

    }catch (err) {
        console.error('error creating mysql', err)
    }

})();

module.exports = {};