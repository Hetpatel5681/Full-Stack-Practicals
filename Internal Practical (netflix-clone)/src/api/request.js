// src/api/requests.js

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;
// Make sure this is in your .env.local file: REACT_APP_OMDB_API_KEY=your_api_key_here
const BASE_URL = "https://www.omdbapi.com/";

// Example movie/series requests
const requests = {
    fetchTrending: `${BASE_URL}?apikey=${API_KEY}&s=avengers&type=movie`,
    fetchTopRated: `${BASE_URL}?apikey=${API_KEY}&s=batman&type=movie`,
    fetchActionMovies: `${BASE_URL}?apikey=${API_KEY}&s=action&type=movie`,
    fetchComedyMovies: `${BASE_URL}?apikey=${API_KEY}&s=comedy&type=movie`,
    fetchHorrorMovies: `${BASE_URL}?apikey=${API_KEY}&s=horror&type=movie`,
    fetchRomanceMovies: `${BASE_URL}?apikey=${API_KEY}&s=romance&type=movie`,
    fetchDocumentaries: `${BASE_URL}?apikey=${API_KEY}&s=documentary&type=movie`,
};

export default requests;
