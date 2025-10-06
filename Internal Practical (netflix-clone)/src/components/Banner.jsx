import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import requests from "../api/request";
import "./Banner.css";

function Banner() {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(requests.fetchAvengers);
            setMovie(request.data.Search[0]); // first movie
        }
        fetchData();
    }, []);

    return (
        <header
            className="banner"
            style={{
                backgroundSize: "cover",
                backgroundImage: `url(${movie?.Poster})`,
                backgroundPosition: "center center",
            }}
        >
            <div className="banner_contents">
                <h1 className="banner_title">{movie?.Title}</h1>
                <p className="banner_description">{movie?.Year}</p>
            </div>
        </header>
    );
}

export default Banner;
