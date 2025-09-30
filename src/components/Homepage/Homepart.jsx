import React from 'react'
import Carousel from 'react-bootstrap/Carousel'
import Image from 'react-bootstrap/Image';
import imgSrc1 from '../../assets/img/bg2.jpg';
import imgSrc2 from '../../assets/img/bg7.jpg';
import imgSrc3 from '../../assets/img/flower.jpg';
import { Container } from 'react-bootstrap';
const Homepart = () => {
    return (
        <div id='section_home' style={{ backgroundColor: "beige" }}>

            <Container>
                <Carousel   slick="true" data-bs-theme="dark">

                    <Carousel.Item>
                        <Image
                            className="d-block w-100"
                            src={imgSrc1}
                            alt="First slide" fluid roundedCircle
                        />

                        <Carousel.Caption>
                            <h5>First slide label</h5>
                            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        <Image
                            className="d-block w-100"
                            src={imgSrc2}
                            alt="Second slide" fluid roundedCircle
                        />

                        <Carousel.Caption>
                            <h5>Second slide label</h5>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item >
                        <Image
                            className="d-block w-100"
                            src={imgSrc3}
                            alt="Third slide" fluid roundedCircle
                        />

                        <Carousel.Caption>
                            <h5>Third slide label</h5>
                            <p>
                                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                            </p>
                        </Carousel.Caption>
                    </Carousel.Item>
                </Carousel>
            </Container>

        </div>
    )
}

export default Homepart
