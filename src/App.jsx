import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import MyNav from "./components/MyNav";
import "./App.css";
import MyMain from "./components/MyMain";

import { BrowserRouter, Routes, Route } from "react-router";
import TvShows from "./pages/TvShows";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <MyNav ImgSrc="../public/logo.png" />
        <Routes>
          <Route path="/" element={<MyMain />} />
          <Route path="/tv-shows" element={<TvShows />} />
          <Route path="/movie-details/:movieId" element={<MovieDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
