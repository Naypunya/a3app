import { useState } from "react";
import { useRouter } from "next/router";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import MainNav from "@/components/MainNav";
import { registerUser } from "@/lib/authenticate";

export default function Register() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [warning, setWarning] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setWarning("");

    try {
      await registerUser(user, password, password2);
      router.push("/login");
    } catch (err) {
      setWarning(err.message);
    }
  }

  return (
    <>
      <MainNav />

      <Container className="login-page-wrap">
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="register-header-card text-center mb-5">
              <Card.Body>
                <h1 className="register-title">Register</h1>
                <p className="register-subtitle">Register for an account:</p>
              </Card.Body>
            </Card>

            {warning && <p className="text-danger">{warning}</p>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-4">
                <Form.Label className="form-label-custom">User:</Form.Label>
                <Form.Control
                  type="text"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="custom-input"
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="form-label-custom">Password:</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="custom-input"
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="form-label-custom">
                  Confirm Password:
                </Form.Label>
                <Form.Control
                  type="password"
                  value={password2}
                  onChange={(e) => setPassword2(e.target.value)}
                  className="custom-input"
                />
              </Form.Group>

              <Button type="submit" className="register-btn">
                Register
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
}
