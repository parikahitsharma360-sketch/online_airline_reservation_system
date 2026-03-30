const express = require ('express');

require('./config/mysql');
require('./models/bookingModel');
require('./models/flightModel');
require('./models/userModel');

const app = express();
const port = process.env.PORT || 3000;

// middleware //

app.use(express.json());

app.get('/', (req, res) => {
    res.json({

        success: true,
        message: 'API running',
        routes: [
            '/api/auth',
            '/api/booking',
            '/api/flight',
            '/api/user'
        ]
    });
});

// routes //

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/booking', require('./routes/bookingRoutes'));
app.use('/api/flight', require('./routes/flightRoutes'));
app.use('/api/user', require('./routes/userRoutes'));

app.listen (port, () => {
console.log(`Server running on http://localhost:${port}`)
});
