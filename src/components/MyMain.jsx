import { Component } from "react";
import MyCar from "./MyCar";
import MyGenres from "./MyGenres";
import MyFooter from "./MyFooter";

class MyMain extends Component {
  render() {
    return (
      <>
        <div className="container-fluid px-4 my-bg">
          <MyGenres />

          <MyCar search="star wars" className="my-4" titolo="Trending now" />

          <MyCar search="harry potter" className="my-4" titolo="Watch it Again" />

          <MyCar search="lord of the rings" className="my-4" titolo="New Releases" />
        </div>
        <MyFooter />
      </>
    );
  }
}

export default MyMain;
