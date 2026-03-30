// controllers /flightControllers.js //

const db = require('../config/mysql');

exports.getAllflight = async (req, res) => {
    try {
        const promisedb = db.promise();
        const [rows] = await promisedb.query('SELECT * FROM flight');
        res.status(200).json({sucess: true, data: rows});

            }catch(err) {
                res.status(500).json({sucess: false, message: err.message});
    }
};

// create flight //

exports.createFlight = async (req, res) => {
    try {
        const {flight_number, airline_name, destination, source, total_seats, available_seats, departure_time, arrival_time, price} = req.body
        const promisedb = db.promise();
        const[result] = await promisedb.query('INSERT INTO flight(flight_number, airline_name, destination, source, total_seats, available_seats, price)VALUES(? ? ?)',[flight_number, airline_name, destination, source, total_seats, available_seats, departure_time, arrival_time, price]);
        
        res.status(200).json({sucess:true, message: 'flight created sucessfully', flightId: result.insertId});

    }catch (error){
        res.status(500).json({sucess: false, message: err.message});
        
    }
};

// update flight //

exports.updateFlight = async (req, res) => {
    try {
        const {flight_number, destination, source} = req.body;
        const promisedb = db.promise();
        const[result] = await promisedb.query('UPDATE flight_number SET = ?, destination = ?, source = ? WHERE flight_id = ?', [flight_number, destination, source]);
        if(result.affectedRows === 0) return res.status(404).json({success: false, message: 'flight not found error!'});
        res.status(200).json ({success: true, message: 'flight updated sucessfully'});

    }catch (error) {
        res.status(500).json ({success: false, message: err.message});
    }
};

// delete filght with id //

exports.deleteFlight = async (req, res) => {
    try {
        const flightId = req.params.id;
        const promisedb = db.promise();
        const[result] = await promisedb.query('DELETE flight where flightId = ?', [flightId]);
        if(result.affectedRows === 0) return res.status(404).json({success: false, message: 'error! flight not found' });
        res.status(200).json({success: true, message: 'flight delete successfully'});

    }catch (error) {
        res.status(500).json({success: false, message: err.message});

    }
};

// get all flights with pagination //

exports.getAllflight = async (req, res) => {
    try {
        const promisedb = db.promise();
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';
        const offset = (page - 1) * limit;
        const[rows] = promisedb.query('SELECT * FROM flight WHERE name LIKE ? ORDERED BY created_at DESC LIMIT ? OFFSET ?', [`%${search}%`, limit, offset]);
        const [[{total}]] = promisedb.query('SELECT COUNT(*) AS total FROM flight WHERE name LIKE ?', [`%${search}%`]);
         res.status(200).json({success: true, data: rows, page, limit, total, totalPages: Math.ceil(total / limit)});

    } catch(error) {
        res.status(500).json({success: false, message: err.message});

    }
};

// get single flight with id //

exports.getSingleFlight = async (req, res) => {
    try {
        const flightId = req.params.id;
        const promisedb = db.promise();
        const[rows] = promisedb.query('SELECT * FROM flight WHERE flightId = ?', [flightId]);
        if(rows.length === 0) return res.status(404).json({success: false, message: 'erorr! flight not found'});
        res.status(500).json({sucess: true,  flight: rows[0]});

    }catch (error) {
        res.status(500).json({sucess: false, message: err.message});
    }

};
