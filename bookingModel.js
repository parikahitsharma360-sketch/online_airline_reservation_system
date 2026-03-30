const db = require('../config/mysql');

(async function createTable(){
    try {
        const promisedb = db.promise();

        // booking //
        await promisedb.query(`
            CREATE TABLE IF NOT EXISTS booking (
            booking_id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            flight_id INT NOT NULL,
            passanger_name VARCHAR(255) NOT NULL,
            passanger_email VARCHAR(255) NOT NULL UNIQUE,
            passanger_phone VARCHAR(20) NOT NULL,
            journey_date DATE NOT NULL,
            price DECIMAL(10,2) NOT NULL,
            payment_status VARCHAR(20) NOT NULL DEFAULT 'pending',
            booking_status VARCHAR(20) NOT NULL DEFAULT 'confirmed',
            age INT NOT NULL,
            gender VARCHAR(20) NOT NULL,
            seat_class VARCHAR(20) NOT NULL,
            seat_number VARCHAR(20) NOT NULL,
            created_at TIMESTAMP  DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
            FOREIGN KEY (flight_id) REFERENCES flights(flight_id)ON DELETE CASCADE 
            )ENGINE=InnoDB;
            `);
            console.log('MYSQL table ensure');

    }catch (err) {
        console.error('error creating mysql', err);

    }
})();

module.exports = {};