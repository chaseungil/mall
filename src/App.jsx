import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import ProductAll from "./com/ProductAll";
import Gi from "./com/Gi";
import Nogi from "./com/Nogi";
import Detail from "./com/Detail";
import Footer from "./com/Footer";

import { Container, Nav, Navbar } from "react-bootstrap";

function App() {
  const [page, setPage] = useState("");

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="header">
        <Container className="container">
          <Navbar.Brand
            className="logo"
            as={Link}
            to="/"
            onClick={() => {
              setPage("");
            }}
          >
            <h1>
              <img src="/images/logo02.png" alt="logo" />
            </h1>
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link
              className="gnb"
              as={Link}
              to="/gi"
              onClick={() => {
                setPage("gi");
              }}
            >
              GI (도복)
            </Nav.Link>
            <Nav.Link
              className="gnb"
              as={Link}
              to="/nogi"
              onClick={() => {
                setPage("nogi");
              }}
            >
              NO-GI (래쉬가드)
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <div className="board">
        <Routes>
          <Route path="/" element={<ProductAll />}></Route>
          <Route path="/gi" element={<Gi />}></Route>
          <Route path="/nogi" element={<Nogi />}></Route>
          <Route
            path="/detail/:id"
            element={<Detail category={page} />}
          ></Route>
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
