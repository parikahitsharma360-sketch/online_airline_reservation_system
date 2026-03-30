// controllers / bookingControllers.js //

const db = require('../config/mysql');

exports.getAllbooking = async(req, res) => {
    try {
        const promisedb = db.promise();
        const[rows] = await promisedb.query('SELECT * FROM booking');
        res.status(200).json({success: true, data: rows, message: 'booking fetched'});

    }catch (error) {
        res.status(200).json({success: false, message: error.message});
        
    }
};

    
 // create booking // 

 exports.createBooking = async (req, res) => {
    try {
        const{passanger_name, passanger_phone, user_id, passanger_email, age, gender, flight_id, seat_class,seat_number, booking_status, price, payment_status} = req.body
        const promisedb = db.promise();
        const [result] = await promisedb.query('INSERT INTO booking(passanger_name, flight_id, user_id, passanger_phone, passanger_email, age, gender, seat_class,seat_number, booking_status, price, payment_status)VALUES(? ? ?)',[passanger_name, passanger_phone, user_id, passanger_email, flight_id, age, gender, seat_class,seat_number, booking_status, price, payment_status]);
        res.status(200).json({success: true, message: 'booking create successfully..', bookingId: result.inseertId});

    }catch (error) {
        res.status(500).json({success: false, message: error.message});

    }

 };

 // update booking with id //

 exports.updateBooking = async (req, res) => {
    try {
        const {passanger_name, payment_status, passanger_email} = req.body
        const promisedb = db.promise();
        const[result] = await promisedb.query('UPDATE passanger_name SET =?, payment_status = ?, passanger_email = ?, WHERE booking_id = ?,',[passanger_name, payment_status, passanger_email]);
        if(result.affectedRows === 0) return res.status(404).json ({success: false, message: 'error! booking not found'});
        res.status(500).json({success: true, message: 'booking updated successfully'});

    }catch (error) {
        res.status(500).json({success: false, message: error.message});

    }
 };

 // delete booking with id //

 exports.deleteBooking = async (req, res) => {
    try {
        const flightId = req.params.id;
        const promisedb = db.promise();
        const[result] = await promisedb.query('DELETE booking WHERE flightId = ?',[flightId]);
        if(result.affectedRows === 0) return res.status({success: false, message: 'ERROR! booking not found'});
        res.status(200).json({success: true, message: 'booking deleted successfully'});

    }catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
 };

 // get all booking with pagination //

 exports.getAllBooking = async (req, res) => {
    try {
        const promisedb = db.promise();
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';
        const offset =  (page - 1) * limit;
        const[rows] = await promisedb.query('SELECT * FROM booking WHERE name LIKE ? ORDERED BY created at DESC LIKE LIMIT ?, OFFSET ?',[`%${search}%`, limit, offset]);
        const[[{total}]] = await promisedb.query('SELECT COUNT(*)AS total FROM WHERE name LIKE ?',[`%${search}%`]);
        res.status(200).json({success: true, data: rows, limit, page, total, totalPages: Math.ceil(total / limit)});
        
    }catch (error) {
     res.status(500).json({success: false, message: error.message});

    }
};

// get single booking with id // 

exports.getSingleBooking = async (req, res) => {
    try {
        const bookingId = req.params.id;
        const promisedb = db.promise();
        const[rows] = promisedb.query('SELECT * FROM booking WHERE bookingid = ?', [bookingId]);
        if(rows.length === 0) return res.status(404).json ({succes: false, message: 'ERROR! booking not found'});
        res.status(200).json({success: true, booking: rows[0]});

    }catch(error) {
        res.status(500).json({success: false, message: error.message});
    }
};