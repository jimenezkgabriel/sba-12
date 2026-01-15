const express = require('express');
const { searchMovies, getMovieDetails } = require('../controllers/movieController.js');

const router = express.Router();

router.get('/search', searchMovies);
router.get('/movies/:id', getMovieDetails);

module.exports = router;