import React from 'react';

import '@blueprintjs/core/lib/css/blueprint.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router,Routes,Route,} from "react-router-dom";
import Home from './components/common/Home';
import Login from './components/common/Login/Login';
import Signup from './components/common/signup/Signup';
import Profile from './components/common/Profile/Profile';
import Content from './components/common/Content/Content';
import Demo from './components/demo/demo';
import Sidebar from './components/demo/Sidebar';
import Todolist from './components/demo/todo_list/Todolist';
import TicTacToe from './components/demo/tic-tac_game/TicTacToe';
import TDropdown from './components/demo/example/TDropdown';
import PeriodPicker from './components/demo/example/Dbutton';






function App() {
  return (
    <div>
      <Router>
        <Routes>
       
        <Route path='/' element={<Home/>}/>
        <Route path='/login'element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/content' element={<Content/>}/>
        <Route path='/demo' element={<Demo/>}/>
        <Route path='/sidebar' element={<Sidebar/>}/>



        <Route path='/todo' element={<Todolist/>}/>
        <Route path='/ticgame' element={<TicTacToe/>}/>
        <Route path='/drop' element={<TDropdown/>}/>
        <Route path='/111' element={<PeriodPicker/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
































// import './App.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Image from 'react-bootstrap/Image';
// import imgSrc from './assets/img/one.jpg';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import Card from 'react-bootstrap/Card';
// import ListGroup from 'react-bootstrap/ListGroup';

// function App() {

//   return (
//     <>
// <Container>
//       <Navbar expand="lg" className="bg-body-tertiary ">
//         <Container>
//           <Navbar.Brand href="#home">
//             <Image
//               src={imgSrc}
//               width="30"
//               height="30"
//               className="d-inline-block align-top fade show"
//               alt="React Bootstrap logo"
//             />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="basic-navbar-nav " />
//           <Navbar.Collapse id="basic-navbar-nav ">
//             <Nav className="me-auto ">
//               <Nav.Link href="#scrollspyHeading">Home</Nav.Link>
//               <Nav.Link href="#link">Link</Nav.Link>
//               <Nav.Link href="#home">About Us</Nav.Link>
//               <NavDropdown title="Dropdown" id="basic-nav-dropdown">
//                 <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
//                 <NavDropdown.Item href="#action/3.2">
//                   Another action
//                 </NavDropdown.Item>
//                 <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
//                 <NavDropdown.Divider />
//                 <NavDropdown.Item href="#action/3.4">
//                   Separated link
//                 </NavDropdown.Item>
//               </NavDropdown>
//               <Nav.Link href="#home">Contact Us</Nav.Link>
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>



//       <p className='display-5 text-capitalize text-center'>hello initha</p>
//       <Image className='d-block mx-auto' src={imgSrc} fluid roundedCircle />
//       <div className="sort d-flex gap-3 " id="scrollspyHeading">
//         <div>
//           <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nobis veniam tempore possimus, ab obcaecati minima, magni animi officia impedit ipsum doloremque aliquam voluptate saepe eos facere non, temporibus accusamus placeat.</p>
//         </div>
//         <div>
//           <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nobis veniam tempore possimus, ab obcaecati minima, magni animi officia impedit ipsum doloremque aliquam voluptate saepe eos facere non, temporibus accusamus placeat.</p>
//         </div>
//         <div>
//           <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nobis veniam tempore possimus, ab obcaecati minima, magni animi officia impedit ipsum doloremque aliquam voluptate saepe eos facere non, temporibus accusamus placeat.</p>
//         </div>
//       </div>
//       <br /><br />
//       <div className="py-5 text-center text-white bg-primary">
//         <div className="container py-5">
//           <div className="row py-5">
//             <div className="mx-auto col-lg-10">
//               <h1 className="display-4 mb-4">This is a test</h1>
//               <p className="lead mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, voluptatum.</p>
//               <a href="#" className="btn btn-light btn-lg">Get Started</a>
//             </div>
//           </div>
//         </div>
//       </div><br /><br />
//      <div className='sort d-flex gap-3 justify-content-around'>
//      <Card style={{ width: '18rem' }}>
//         <Card.Img variant="top" src={imgSrc} />
//         <Card.Body>
//           <Card.Title>Card Title</Card.Title>
//           <Card.Text>
//             Some quick example text to build on the card title and make up the
//             bulk of the card's content.
//           </Card.Text>
//         </Card.Body>
//         <ListGroup className="list-group-flush">
//           <ListGroup.Item>Cras justo odio</ListGroup.Item>
//           <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
//           <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
//         </ListGroup>
//         <Card.Body>
//           <Card.Link href="#">Card Link</Card.Link>
//           <Card.Link href="#">Another Link</Card.Link>
//         </Card.Body>
//       </Card>
//       <Card style={{ width: '18rem' }}>
//         <Card.Img variant="top" src={imgSrc} />
//         <Card.Body>
//           <Card.Title>Card Title</Card.Title>
//           <Card.Text>
//             Some quick example text to build on the card title and make up the
//             bulk of the card's content.
//           </Card.Text>
//         </Card.Body>
//         <ListGroup className="list-group-flush">
//           <ListGroup.Item>Cras justo odio</ListGroup.Item>
//           <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
//           <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
//         </ListGroup>
//         <Card.Body>
//           <Card.Link href="#">Card Link</Card.Link>
//           <Card.Link href="#">Another Link</Card.Link>
//         </Card.Body>
//       </Card>
//       <Card style={{ width: '18rem' }}>
//         <Card.Img variant="top" src={imgSrc} />
//         <Card.Body>
//           <Card.Title>Card Title</Card.Title>
//           <Card.Text>
//             Some quick example text to build on the card title and make up the
//             bulk of the card's content.
//           </Card.Text>
//         </Card.Body>
//         <ListGroup className="list-group-flush">
//           <ListGroup.Item>Cras justo odio</ListGroup.Item>
//           <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
//           <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
//         </ListGroup>
//         <Card.Body>
//           <Card.Link href="#">Card Link</Card.Link>
//           <Card.Link href="#">Another Link</Card.Link>
//         </Card.Body>
//       </Card>
//      </div>
//       <br />
//       <footer>
//         <div className="main-content">


//           <div className='d-flex justify-content-around' style={{ backgroundColor: 'blue', color: 'white' }}>
//             {/* <div className="left box">
//               <h2>About us</h2>
//               <div className="content">
//                 <p>
//                   CodinNepal is a YouTube channel where you can learn web designing, web development, UI/UX designing, HTML, CSS tutorials, hover animation and effects, JavaScript, and jQuery tutorials, and related content.
//                 </p>
//                 <div className="social">
//                   <a href="https://facebook.com/coding.np"><span className="fab fa-facebook-f" /></a>
//                   <a href="#"><span className="fab fa-twitter" /></a>
//                   <a href="https://instagram.com/coding.np"><span className="fab fa-instagram" /></a>
//                   <a href="https://youtube.com/c/codingnepal"><span className="fab fa-youtube" /></a>
//                 </div>
//               </div>
//             </div> */}
//             <div className="center box">
//               <h2>Address</h2>
//               <div className="content">
//                 <div className="place">
//                   <span className="fas fa-map-marker-alt" />
//                   <span className="text">Birendranagar, Surkhet</span>
//                 </div>
//                 <div className="phone">
//                   <span className="fas fa-phone-alt" />
//                   <span className="text">+089-765432100</span>
//                 </div>
//                 <div className="email">
//                   <span className="fas fa-envelope" />
//                   <span className="text">abc@example.com</span>
//                 </div>
//               </div>
//             </div>

//             <div className="right box">
//               <h2>Contact us</h2>
//               <div className="content">
//                 <form action="#">
//                   <div className="email">
//                     <div className="text">Email *</div>
//                     <input type="email" required />
//                   </div>
//                   <div className="msg">
//                     <div className="text">Message *</div>
//                     <textarea id="msgForm" rows="2" cols="25" required></textarea>
//                   </div>
//                   <br />
//                   <div className="btn">
//                     <button type="submit">Send</button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>

//           <div className="bottom">
//             <center>
//               <span className="credit">Created By <a href="https://youtube.com/c/codingnepal">CodingNepal</a> | </span>
//               <span className="far fa-copyright"></span> 2020 All rights reserved.
//             </center>
//           </div>
//         </div>
//       </footer>
//       </Container>
//     </>
//   );
// }

// export default App;














{/* <nav className="navbar navbar-expand-lg navbar-light shadow-sm bg-light fixed-top">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <svg width="40px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 512 512" style={{ enableBackground: 'new 0 0 512 512' }} xmlSpace="preserve">
              <g>
                <g>
                  <path d="M511.981,118.509c-0.135-2.956-1.892-5.726-4.565-7.04l-159.24-79.62c-3.776-1.887-8.363-0.64-10.664,2.898 L229.916,200.282l-55.413-85.891c-0.796-1.235-1.945-2.264-3.259-2.922l-159.24-79.62C6.582,29.138,0,33.218,0,39.268v79.621 c0,4.581,3.712,8.294,8.294,8.294c4.581,0,8.294-3.712,8.294-.294V52.687l142.652,71.326v335.32L16.587,388.008V154.277c0-4.581-3.712-8.294-8.294-8.294c-4.581,0-8.294,3.712-8.294,8.294v238.857c0,3.142,1.775,6.013,4.585,7.418l159.24,79.62c5.427,2.714,12.003-1.375,12.003-7.418V318.087l324.17,162.085c5.427,2.714,12.003-1.375,12.003-7.418V118.888	C512,118.76,511.987,118.636,511.981,118.509z M175.827,299.541v-152.5l145.239,225.12L175.827,299.541z M495.413,459.335 l-139.34-69.671l108.576-186.993c2.299-3.961,0.952-9.037-3.009-11.337c-3.96-2.298-9.036-0.953-11.337,3.009L344.094,377.258 L239.77,215.555L347.383,49.998l144.717,72.359l-26.387,45.446c-2.299,3.961-0.952,9.037,3.009,11.337	c3.958,2.297,9.035,0.953,11.337-3.009l15.354-26.443V459.335z" fill="#000" />
                </g>
              </g>
            </svg>
            <span className="ml-3 font-weight-bold">BRAND</span>
          </a>
          <button className="navbar-toggler navbar-toggler-right border-0 " type="button" data-toggle="collapse" data-target="#navbar4">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbar4">
            <ul className="navbar-nav mr-auto pl-lg-4">
              <li className="nav-item px-lg-2 active">
                <a className="nav-link" href="#">
                  <span className="d-inline-block d-lg-none icon-width"><i className="fas fa-home"></i></span>Home
                </a>
              </li>
              <li className="nav-item px-lg-2">
                <a className="nav-link" href="#">
                  <span className="d-inline-block d-lg-none icon-width"><i className="fas fa-spa"></i></span>Services
                </a>
              </li>
              <li className="nav-item px-lg-2">
                <a className="nav-link" href="#">
                  <span className="d-inline-block d-lg-none icon-width"><i className="far fa-user"></i></span>About
                </a>
              </li>
              <li className="nav-item px-lg-2 dropdown d-menu">
                <a className="nav-link dropdown-toggle" href="#" id="dropdown01" onClick={toggleDropdown}>
                  <span className="d-inline-block d-lg-none icon-width"><i className="far fa-caret-square-down"></i></span>Dropdown
                </a>
                <div className={`dropdown-menu shadow-sm sm-menu ${dropdownOpen ? 'show' : ''}`} aria-labelledby="dropdown01">
                  <a className="dropdown-item" href="#">Action</a>
                  <a className="dropdown-item" href="#">Another action</a>
                  <a className="dropdown-item" href="#">Something else here</a>
                </div>
              </li>
              <li className="nav-item px-lg-2">
                <a className="nav-link" href="#">
                  <span className="d-inline-block d-lg-none icon-width"><i className="far fa-envelope"></i></span>Contact
                </a>
              </li>
            </ul>
            <ul className="navbar-nav ml-auto mt-3 mt-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="fab fa-twitter"></i><span className="d-lg-none ml-3">Twitter</span>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="fab fa-facebook"></i><span className="d-lg-none ml-3">Facebook</span>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="fab fa-instagram"></i><span className="d-lg-none ml-3">Instagram</span>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="fab fa-linkedin"></i><span className="d-lg-none ml-3">LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav> */}