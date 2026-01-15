const axios = require('axios');
require('dotenv').config();
const OMDB_API_KEY = process.env.OMDB_API_KEY;
const BASE_URL = 'http://www.omdbapi.com/?apikey=' + OMDB_API_KEY

const searchMovies = async (req, res) => {
    try {
        if (!req.query.title) {
            return res.status(400).json({ error: 'Title query parameter is required' });
        }
        const { title } = req.query;

        const response = await axios.get(`${BASE_URL}&s=${encodeURIComponent(title)}`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching movie data' });
    }
};

const getMovieDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const response = await axios.get(`${BASE_URL}&i=${encodeURIComponent(id)}`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching movie details' });
    }
};

module.exports = { searchMovies, getMovieDetails };