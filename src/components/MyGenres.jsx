import { Dropdown, ButtonGroup, Button } from "react-bootstrap";

const MyGenres = () => {
  return (
    // ho trovato questo dropdow in documentazione react-bootstrap
    // mi sono complicato la vita per il niente, sistemo se ho tempo
    <div className="d-flex mt-3">
      <h1 className="fw-bold text-white me-2">Tv Shows</h1>
      <Dropdown as={ButtonGroup} className="px-3">
        <Button className=" my-bg-dropdown  px-5" variant="dark">
          Genres
        </Button>

        <Dropdown.Toggle className=" my-bg-dropdown" id="dropdown-split-basic" variant="dark" />

        <Dropdown.Menu className=" my-bg-dropdown text-white" variant="dark">
          <Dropdown.Item className="  text-white" href="#/action-1">
            Comedy
          </Dropdown.Item>
          <Dropdown.Item className="  text-white" href="#/action-2">
            Drama
          </Dropdown.Item>
          <Dropdown.Item className="  text-white" href="#/action-3">
            Thriller
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
};
export default MyGenres;
