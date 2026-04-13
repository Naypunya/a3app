import { useState } from "react";
import { useRouter } from "next/router";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import MainNav from "@/components/MainNav";
import { authenticateUser } from "@/lib/authenticate";

export default function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [warning, setWarning] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setWarning("");

    try {
      await authenticateUser(user, password);
      router.push("/books");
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
            <Card className="login-header-card text-center mb-5">
              <Card.Body>
                <h1 className="login-title">Login</h1>
                <p className="login-subtitle">
                  Enter your login information below:
                </p>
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

              <Button type="submit" className="login-btn">
                Login
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
}
