import { Component } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Alert, Spinner } from "react-bootstrap";
import { Link } from "react-router";

class MyCar extends Component {
  state = {
    movies: [],
    isLoading: true,
    hasError: false,
    errorMessage: "",
  };

  componentDidMount = async () => {
    try {
      const response = await fetch(`http://www.omdbapi.com/?apikey=59d5f0ad&s=${this.props.search}`);
      if (response.ok) {
        const data = await response.json();
        this.setState({ movies: data.Search });
      } else {
        console.log("error while fetching");
      }
    } catch (e) {
      this.setState({ hasError: true, errorMessage: e.message });
    } finally {
      this.setState({ isLoading: false });
    }
  };

  render() {
    const settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 5,
      slidesToScroll: 1,
      swipeToSlide: true,

      responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 4 } },
        { breakpoint: 992, settings: { slidesToShow: 3 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    };

    return (
      <div>
        <h3 className="fw-bold text-white mt-5 mb-4">{this.props.titolo}</h3>

        {this.state.isLoading && <Spinner animation="border" variant="light" />}

        {/* {this.state.hasError && <Alert variant="danger">{this.state.errorMessage}</Alert>}

        {!this.state.hasError && this.state.movies.length === 0 && !this.state.isLoading && <Alert variant="info">Nessun film trovato</Alert>}

        {!this.state.isLoading && !this.state.hasError && this.state.movies.length > 0 && ( */}
        <Slider {...settings}>
          {this.state.movies.map((movie) => (
            <div key={movie.imdbID} className="carousel-card">
              <Link to={`/movie-details/${movie.imdbID}`}>
                <img src={movie.Poster} alt={movie.Title} />
              </Link>
            </div>
          ))}
        </Slider>

        {/* )} */}
      </div>
    );
  }
}
export default MyCar;
