// import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Visual from "./com/Visual";
import ProductAll from "./com/ProductAll";
import Gi from "./com/Gi";
import Nogi from "./com/Nogi";
import Detail from "./com/Detail";

import { Container, Nav, Navbar } from "react-bootstrap";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand as={Link} to="/">
            GRIP & FLOW
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/gi">
              GI (도복)
            </Nav.Link>
            <Nav.Link as={Link} to="/nogi">
              NO-GI (래쉬가드)
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Visual />
      <div className="board">
        <Routes>
          <Route path="/" element={<ProductAll />}></Route>
          <Route path="/gi" element={<Gi />}></Route>
          <Route path="/nogi" element={<Nogi />}></Route>
          <Route path="/detail/:id" element={<Detail />}></Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
