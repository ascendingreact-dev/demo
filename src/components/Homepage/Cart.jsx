import React, { useState, useEffect } from "react";
import imgSrc1 from "../../assets/img/p1.jpg";
import imgSrc2 from "../../assets/img/p3.jpg";
import imgSrc3 from "../../assets/img/p3.jpg";
import imgSrc4 from "../../assets/img/p1.jpg";
import imgSrc5 from "../../assets/img/m1.jpg";
import imgSrc6 from "../../assets/img/m2.jpg";
import imgSrc7 from "../../assets/img/m3.jpg";
import imgSrc8 from "../../assets/img/m4.jpg";
import imgSrc9 from "../../assets/img/l1.jpg";
import imgSrc10 from "../../assets/img/l2.jpg";
import imgSrc11 from "../../assets/img/l3.jpg";
import imgSrc12 from "../../assets/img/l4.jpg";
import "./Cart.scss";
import { Button, Image, Modal, Table } from "react-bootstrap";

const products = [
  {
    id: 1,
    title: "Product 1",
    description: "Some quick example text",
    price: 100,
    imgSrc: imgSrc1,
    category: "Camera",
  },
  {
    id: 5,
    title: "Product 5",
    description: "Some quick example text",
    price: 100,
    imgSrc: imgSrc5,
    category: "Mobile",
  },
  {
    id: 2,
    title: "Product 2",
    description: "Some quick example text",
    price: 200,
    imgSrc: imgSrc2,
    category: "Camera",
  },
  {
    id: 9,
    title: "Product 9",
    description: "Some quick example text",
    price: 100,
    imgSrc: imgSrc9,
    category: "Laptop",
  },
  {
    id: 6,
    title: "Product 6",
    description: "Some quick example text",
    price: 200,
    imgSrc: imgSrc6,
    category: "Mobile",
  },
  {
    id: 3,
    title: "Product 3",
    description: "Some quick example text",
    price: 300,
    imgSrc: imgSrc3,
    category: "Camera",
  },
  {
    id: 11,
    title: "Product 11",
    description: "Some quick example text",
    price: 300,
    imgSrc: imgSrc11,
    category: "Laptop",
  },
  {
    id: 4,
    title: "Product 4",
    description: "Some quick example text",
    price: 400,
    imgSrc: imgSrc4,
    category: "Camera",
  },
  {
    id: 12,
    title: "Product 12",
    description: "Some quick example text",
    price: 400,
    imgSrc: imgSrc12,
    category: "Laptop",
  },
  {
    id: 7,
    title: "Product 7",
    description: "Some quick example text",
    price: 300,
    imgSrc: imgSrc7,
    category: "Mobile",
  },
  {
    id: 10,
    title: "Product 10",
    description: "Some quick example text",
    price: 200,
    imgSrc: imgSrc10,
    category: "Laptop",
  },
  {
    id: 8,
    title: "Product 8",
    description: "Some quick example text",
    price: 400,
    imgSrc: imgSrc8,
    category: "Mobile",
  },
];

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All"); // New state for category filter

  useEffect(() => {
    const cartData = JSON.parse(localStorage.getItem("shoppingCart"));
    if (cartData) {
      setCart(cartData);
      setCartCount(cartData.reduce((acc, item) => acc + item.count, 0));
    }
  }, []);

  const saveCart = (updatedCart) => {
    localStorage.setItem("shoppingCart", JSON.stringify(updatedCart));
    setCart(updatedCart);
    setCartCount(updatedCart.reduce((acc, item) => acc + item.count, 0));
  };

  const updateCart = (product) => {
    const cartCopy = [...cart];
    const itemIndex = cartCopy.findIndex(
      (item) => item.title === product.title
    );

    if (itemIndex >= 0) {
      cartCopy[itemIndex].count += 1;
    } else {
      cartCopy.push({
        title: product.title,
        price: product.price,
        count: 1,
        imgSrc: product.imgSrc,
      });
    }

    saveCart(cartCopy);
  };

  const deleteItemFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    saveCart(updatedCart);
  };

  const handleCountChange = (index, newCount) => {
    const updatedCart = [...cart];
    updatedCart[index].count = Number(newCount);
    saveCart(updatedCart);
  };

  const calculateTotal = () => {
    return cart
      .reduce((total, item) => total + item.price * item.count, 0)
      .toFixed(2);
  };

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div id="section_product">
      <br />
      <Button variant="success" className="my-2 my-sm-0" onClick={handleShow}>
        <i className="fas fa-shopping-cart"></i> Cart ({cartCount})
      </Button>

      {/* Buttons for filtering by category */}
      <div className="my-3">
        <Button
          variant={selectedCategory === "All" ? "primary" : "secondary"}
          onClick={() => setSelectedCategory("All")}
        >
          All
        </Button>{" "}
        <Button
          variant={selectedCategory === "Mobile" ? "primary" : "secondary"}
          onClick={() => setSelectedCategory("Mobile")}
        >
          Mobile
        </Button>{" "}
        <Button
          variant={selectedCategory === "Laptop" ? "primary" : "secondary"}
          onClick={() => setSelectedCategory("Laptop")}
        >
          Laptop
        </Button>{" "}
        <Button
          variant={selectedCategory === "Camera" ? "primary" : "secondary"}
          onClick={() => setSelectedCategory("Camera")}
        >
          Camera
        </Button>
      </div>

      <div
        data-aos="zoom-in"
        className="d-flex flex-wrap gap-1 justify-content-around"
      >
        {filteredProducts.map((product) => (
          <div
            className="Couter card"
            style={{ width: "18rem", margin: "15px" }}
            key={product.id}
          >
            <Image
              fluid
              src={product.imgSrc}
              data-aos="zoom-in-up"
              className="card-img-top"
              alt={product.title}
            />
            <div className="card-body" data-aos="flip-down">
              <h5 className="card-title">{product.title}</h5>
              <p className="card-text">{product.description}</p>
              <p>${product.price}</p>
              <Button variant="primary" onClick={() => updateCart(product)}>
                Add to Cart
              </Button>
            </div>
          </div>
        ))}
      </div>
      <br />

      <Modal
        show={showModal}
        onHide={handleClose}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Your Cart</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Wrapping table in a responsive container */}
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Image</th>
                  <th>Price</th>
                  <th>Count</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={index}>
                    <td>{item.title}</td>
                    <td>
                      <Image
                        fluid
                        src={item.imgSrc}
                        alt={item.title}
                        style={{ width: "60px" }}
                      />
                    </td>
                    <td>${item.price}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Button
                          variant="outline-secondary"
                          onClick={() =>
                            handleCountChange(index, item.count - 1)
                          }
                          disabled={item.count <= 1}
                        >
                          -
                        </Button>
                        <span className="mx-2">{item.count}</span>
                        <Button
                          variant="outline-secondary"
                          onClick={() =>
                            handleCountChange(index, item.count + 1)
                          }
                        >
                          +
                        </Button>
                      </div>
                    </td>

                    <td>${(item.price * item.count).toFixed(2)}</td>
                    <td>
                      <Button
                        variant="danger"
                        onClick={() => deleteItemFromCart(index)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <h5>Total: ${calculateTotal()}</h5>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="success">Proceed to Checkout</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Cart;
