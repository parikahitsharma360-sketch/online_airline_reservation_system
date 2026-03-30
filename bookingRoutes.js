// routes / bookingRoutes.js //

const express = require('express');

const router =  express.Router();

const bookingController = require('../controllers/bookingController');

router.get('/', bookingController.getAllBooking);

router.post('/', bookingController.createBooking);

router.put('/:id', bookingController.updateBooking);

router.delete('/:id', bookingController.deleteBooking);

router.get('/:id', bookingController.getSingleBooking);

module.exports = router;