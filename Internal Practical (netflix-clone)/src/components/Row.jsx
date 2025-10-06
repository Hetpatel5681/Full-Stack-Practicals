import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Row.css";

function Row({ title, fetchUrl }) {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const request = await axios.get(fetchUrl);
                console.log("API Response for", title, request.data); // 👈 Debug
                setMovies(request.data.Search || []);
            } catch (error) {
                console.error("Error fetching data:", error.message);
            }
        }
        fetchData();
    }, [fetchUrl]);

    return (
        <div className="row">
            <h2>{title}</h2>
            <div className="row__posters">
                {movies.map((movie) => (
                    <img
                        key={movie.imdbID}
                        className="row__poster"
                        src={movie.Poster}
                        alt={movie.Title}
                    />
                ))}
            </div>
        </div>
    );
}

export default Row;
