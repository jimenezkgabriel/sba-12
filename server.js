const express = require('express');
const routes = require('./routes/movieRoutes.js');
require('dotenv').config();
const PORT = process.env.PORT || 3000;

const app = express();

app.use('/api/', routes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});