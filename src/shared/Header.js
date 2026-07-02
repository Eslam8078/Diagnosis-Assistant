import React from 'react';
import '../style/Header.css';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
  
  return (

<Navbar bg="dark" variant="dark" className="header">
<Container>
   <Navbar.Brand className="brand">Diagnosis Assistant</Navbar.Brand>
   <Nav className="me-auto">
    
   <Nav.Link href="/" className="p-3">Home</Nav.Link>
   <Nav.Link href="/Diagnosis" className="p-3">Diagnosis</Nav.Link>
   <Nav.Link href="/Contact" className="p-3">Contact us</Nav.Link>
   <Nav.Link href="/Login" className="p-3">Login</Nav.Link>
   <Nav.Link href="/Register" className="p-3">Register</Nav.Link>
   
  </Nav>
  <Form className="d-flex">
          <Form.Control
            type="search"
            placeholder="Search"
            className="me-2"
            aria-label="Search"
          />
          <Button variant="outline-success  text-light ">Search</Button>
        </Form>
</Container>
</Navbar>


  );
}

export default Header;