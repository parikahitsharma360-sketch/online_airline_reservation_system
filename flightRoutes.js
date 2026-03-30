// routes / flightRoutes.js //

const express = require('express');

const router = express.Router();

const flightController = require('../controllers/flightController');

router.get('/', flightController.getAllflight);

router.post('/', flightController.createFlight);

router.put('/:id', flightController.updateFlight);

router.delete('/:id', flightController.deleteFlight);

router.get('/:id', flightController.getSingleFlight);

module.exports = router;