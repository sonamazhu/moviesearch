const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.static(__dirname));

const API_KEY = "3b0aff34";

app.get("/movies", async (req, res) => {

    const title = req.query.title;
    const year = req.query.year;

    if (!title) {
        return res.json([]);
    }

    const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(title)}`
    );

    let movies = response.data.Search || [];

    if (year) {
        movies = movies.filter(movie => movie.Year === year);
    }

    res.json(movies);

});

app.get("/movies/:id", async (req, res) => {

    const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${req.params.id}`
    );

    res.json(response.data);

});

app.listen(3013, () => {
    console.log("Server Running on http://localhost:3013");
});