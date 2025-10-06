import React from "react";
import Row from "./components/Row";
import requests from "./api/requests";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      <Row title="Batman Movies" fetchUrl={requests.fetchBatman} />
      <Row title="Avengers Movies" fetchUrl={requests.fetchAvengers} />
      <Row title="Harry Potter Movies" fetchUrl={requests.fetchHarryPotter} />
      <Row title="Spider-Man Movies" fetchUrl={requests.fetchSpiderMan} />
    </div>
  );
}

export default App;
