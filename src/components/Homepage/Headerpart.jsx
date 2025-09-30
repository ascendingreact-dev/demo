import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavDropdown } from 'react-bootstrap';

import Image from 'react-bootstrap/Image';
import { isAuthenticated } from '../../services/Auth';
import { useNavigate } from 'react-router-dom';

const Headerpart = () => {
  // Mock state to track if user is logged in
  const navigate = useNavigate();

  const nav_items = [

    { from: "Service", to: "section_service" },
    { from: "Product", to: "section_product" },
    { from: "Contact", to: "section_contact" }

  ];

  const logout = () => {
    localStorage.removeItem('idToken');
    window.location.reload();
    navigate('/')
  }

  return (
    <div>
      <div className="text-center bg-dark text-white p-1">
        {!isAuthenticated() ? <p className="mb-0 fw-bold text-end"><a href="/signup">Registration</a></p> : null}
      </div>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '24px', fontWeight: 'bold' }}>
            TSI
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" style={{marginLeft:"50px"}}>
            <Nav.Link href="/">Home</Nav.Link>
            <Nav className="me-auto">

              {nav_items.map((item, index) => (
                <Nav.Link key={index} href={`#${item.to}`}>
                  {item.from}
                </Nav.Link>))}

            </Nav>
            {isAuthenticated() ? <Nav.Link href="/content" style={{ marginRight: '15px' }}>Content</Nav.Link> : null}
            {!isAuthenticated() ? <Nav.Link href="/login">Login</Nav.Link> : null}
            {isAuthenticated() ? <Navbar>
              <Navbar.Toggle aria-controls="navbar-list-4" />
              <Navbar.Collapse id="navbar-list-4">
                <Nav className="ml-auto">
                  <NavDropdown
                    title={
                      <Image
                        src="https://s3.eu-central-1.amazonaws.com/bootstrapbaymisc/blog/24_days_bootstrap/fox.jpg"
                        width="40"
                        height="40"
                        roundedCircle
                        alt="profile"
                      />
                    }
                    id="navbarDropdownMenuLink">

                    <NavDropdown.Item href="#">Dashboard</NavDropdown.Item>
                    <NavDropdown.Item href="/profile">Edit Profile</NavDropdown.Item>
                    {isAuthenticated() ? <NavDropdown.Item onClick={logout} >LogOut</NavDropdown.Item> : null}
                  </NavDropdown>
                </Nav>
              </Navbar.Collapse>
            </Navbar> : null}
          </Navbar.Collapse>

        </Container>

      </Navbar>
    </div>
  );
};

export default Headerpart;




// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import { NavDropdown, Button, Modal, Table } from 'react-bootstrap';
// import { isAuthenticated } from '../../services/Auth';
// import { useNavigate } from 'react-router-dom';
// // Import ProductList
//  // Import Cart component

// const Headerpart = () => {
//   const navigate = useNavigate();


//   const nav_items = [
//     { from: "Service", to: "section_service" },
//     { from: "Product", to: "section_product" },
//     { from: "Contact", to: "section_contact" }
//   ];

//   const logout = () => {
//     localStorage.removeItem('idToken');
//     window.location.reload();
//     navigate('/');
//   };

//   // Load cart from localStorage on initial render
 

//   return (
//     <div>
//       <div className="text-center bg-dark text-white p-1">
//         {!isAuthenticated() ? <p className="mb-0 fw-bold text-end"><a href="/signup">Registration</a></p> : null}
//       </div>
//       <Navbar expand="lg" className="bg-body-tertiary">
//         <Container>
//           <Navbar.Brand style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '24px', fontWeight: 'bold' }}>
//             TSI
//           </Navbar.Brand>

//           <Navbar.Toggle aria-controls="basic-navbar-nav" />
//           <Navbar.Collapse id="basic-navbar-nav" style={{ marginLeft: "50px" }}>
//             <Nav.Link href="/">Home</Nav.Link>
//             <Nav className="me-auto">
//               {nav_items.map((item, index) => (
//                 <Nav.Link key={index} href={`#${item.to}`}>
//                   {item.from}
//                 </Nav.Link>
//               ))}
//             </Nav>

          

//             {isAuthenticated() ? <Nav.Link href="/content" style={{ marginRight: '15px' }}>Content</Nav.Link> : null}
//             {!isAuthenticated() ? <Nav.Link href="/login">Login</Nav.Link> : null}
//             {isAuthenticated() && (
//               <Navbar>
//                 <Navbar.Toggle aria-controls="navbar-list-1" />
//                 <NavDropdown title="Profile" id="navbar-list-1">
//                   <NavDropdown.Item href="#action/3.1">Profile</NavDropdown.Item>
//                   <NavDropdown.Item href="#action/3.2" onClick={logout}>Logout</NavDropdown.Item>
//                 </NavDropdown>
//               </Navbar>
//             )}
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>

    
//     </div>
//   );
// };

// export default Headerpart;

