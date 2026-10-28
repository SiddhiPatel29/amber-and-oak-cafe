require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const menuRoutes = require('./routes/MenuRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const contactRoutes = require('./routes/contactRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB(); // attempt the database connection as soon as the server starts

app.use(cors()); // allow cross-origin requests from the frontend
app.use(express.json()); // parse incoming JSON request bodies into req.body
app.use('/api/menu', menuRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/newsletter', newsletterRoutes);

app.get('/', (req, res) => {
    res.send('Hello from your cafe server!');
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})
