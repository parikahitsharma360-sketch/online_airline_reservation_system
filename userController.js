// controller / userController.js //

const db = require('../config/mysql');

exports.getAllUser = async (req, res) => {
    try {
        const promisedb = db.promise();
        const[rows] = await promisedb.query('SELECT * FROM user');
        res.status(200).json({success: true, data: rows});

    }catch (error) {
        res.status(500).json({success: false, message: error.message});

    }
};

// create user //

exports.createUser = async (req, res) => {
    try {
      const {user_name, User_email, user_phone, password, role, is_verified} = req.body;
      const promisedb = db.promise();
      const[result] = await promisedb.query('INSERT INTO user(user_name, User_email, user_phone, password, role, is_verified)VALUES(? ? ? ? ? ?)', [user_name, User_email, user_phone, password, role, is_verified]);
      res.status(200).json({success: true, message: 'user created successfully', userId: result.insertId});

    }catch (error) {
        res.status(500).json({success: false, message: err.message});
        
    }
};

// update user with id //

exports.updateUser = async (req, res) => {
    try {
        const {password, user_name} = req.body
        const promisedb = db.promise();
        const[result] = await promisedb.query('UPDATE user_name FROM SET = ?, password = ? WHERE user_id = ?',[password, user_name]);
        if(result.affectedRows === 0) return res.status(404).json({succcess: false, message: 'ERROR! user  not found'});
        res.status(200).json({success: true, message: 'user updated successfully'});

    }catch(error) {
        res.status(500).json({success: false, message: err.message});

    }
};

// delete user with id //

exports.deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const promisedb = db.promise();
        const[result] = await promisedb.query('DELETE user WHERE user_id = ?',[userId]);
        if(result.affectedRows === 0)  return res.status(404).json({success: false, message: 'ERROR! user not found'});
        res.status(200).json({success: true, message: 'user deleted successfully'});

    }catch (error) {
        res.status(500).json({success: false, message: err.message});
        
    }
};

// get all user with pagination //

exports.getAllUser = async (req, res) => {
    try {
        const promisedb = db.promise();
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";
        const offset = (page - 1) * limit;
        const[rows] = await promisedb.query('SELECT * FROM user WHERE user_name LIKE ? ORDER BY created at DESC LIMIT ? OFFSET ?', [`%${search}%`, limit, offset]);
        const [[{total}]] = await promisedb.query('SELECT COUNT(*) AS total FROM user WHERE name LIKE ?',[`%${search}%`]);
        res.status(200).json({success: true, data: rows, page, limit, total, totalpages: Math.ceil(total / limit)});

    }catch (error) {
        res.status(500).json({success: false, message: err.message});

    }
};

// get single user with id //

exports.getSingleUser = async (req, res) => {
    try {
        const user_id = req.params.id;
        const promisedb = db.promise();
        const[rows] = promisedb.query('SELECT * FROM user WHERE user_id = ?',[user_id]);
        if(rows.length === 0) return res.status(404).json({success: false, message: 'ERROR! user not found'});
        res.status(200).json({success: true, data: rows[0]});

    }catch (error) {
        res.status(500).json({success: false, message: err.message});

    }
};