import React, { useState } from 'react';
import { GiCash } from "react-icons/gi";
import { Container, Card, Button, Form, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(null);



// calc discnt
  const calculateDiscount = () => {
  
    if ( price <= 0 || discount <= 0) {
      alert("Please enter valid numbers");
      return;
    }

    const discountAmt = (price * discount) / 100;
    const finalAmt = price - discountAmt;
     
    setDiscountAmount(discountAmt);
    setFinalPrice(finalAmt);

    if (finalAmt<=0) {
      alert('no discounts posible')  
      // if discount amount is -1 dont display finlprice andamount
       setFinalPrice(null);
    setDiscountAmount(null);
    } 
  };

  const reSet=()=>{
  setPrice('')
  setDiscount('')
  setFinalPrice(0)
  setDiscountAmount(0)
}


  return (
 
     <Container className="mt-5 ">
      <Card className="p-4  border-0 rounded-4 bg-light " >
        <Card.Body>
          <Row className="align-items-center">
            <Col md={6} className="text-center">
              <h1 className="text-success mb-3">
                <GiCash /> Discount Calculator </h1>

              <p className="text-warning">"Find the final price in a snap!"</p>
                                                            <img  height={62} src="https://cdn.dribbble.com/userupload/22523327/file/original-69de296a1e07004737edf344df4108a4.gif" alt="" />

                <Card className="mt-4 text-center border-0 shadow-sm bg-white">
                  <Card.Body>

                    <p><b>Discount Amount:</b> ₹{discountAmount}</p>
                    <p><b>Final Price:</b> ₹{finalPrice}</p>
                    <p className="text-success fw-bold">
                      You saved ₹{discountAmount} 🎉
                    </p>
                  </Card.Body>
                </Card>
            
            </Col>

         
            <Col md={6}>
              <Form>
                  <img height={62}width={302} src="https://baseec-img-mng.akamaized.net/images/shop_front/mieyamieya-official-ec/e3d38df2dce8c7df56b7545439ad5df4.jpg" alt="" />

                <Form.Group className="mb-3">
                  <Form.Label><b>Original Price</b></Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter Original Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><b>Discount (%)</b></Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter Discount %"
                     value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                  />
                </Form.Group>

                <div className="d-flex justify-content-center gap-3 mt-3">
                  <Button variant="primary" onClick={calculateDiscount}>
                    Calculate
                  </Button>
                  <Button variant="dark" onClick={reSet}>
                    Reset
                  </Button>
                </div>
              </Form>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default App;