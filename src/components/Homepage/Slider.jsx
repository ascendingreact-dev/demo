import React, { useState, useEffect} from 'react'; // Fix the double import of React
import './Slider.scss';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { UserDetailApi } from '../../services/Api';

const Slider = () => {

  const [user, setUser] = useState({ name: "", email: "", localId: "" })

useEffect(()=>{
UserDetailApi().then((response)=>{
  console.log(response)
  setUser({name:response.data.users[0].displayName,
    email:response.data.users[0].email,
    localId:response.data.users[0].localId,
  })
})
},[])

  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);
  return (
    <div id='section_service'>

      <div
        data-aos="flip-left"
        className="bg-violet vh-100 d-flex align-items-center justify-content-center"
      >
        <Container>
          <Row className="justify-content-center">
            <Col md={6}>

              <Card className="shadow-lg fade-in">
                <Card.Body data-aos="flip-left">
                  <h2 className="text-center text-dark-violet mb-4">{user.name} Details</h2>

                  {user.name && user.email && user.localId ? (
                    <div>
                      <div className="mb-3">
                        <strong>NAME:</strong> {user.name}
                      </div>
                      <div className="mb-3">
                        <strong>MY EMAIL:</strong> {user.email}
                      </div>
                      <div className="mb-3">
                        <strong>MY ID:</strong> {user.localId}
                      </div>
                    </div>
                  ) : (
                    <p>Loading...</p>
                  )}


                  <div className="text-center">
                    <Button href='/profile' variant="primary" className="btn-dark-violet">SEE MORE</Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default Slider;
