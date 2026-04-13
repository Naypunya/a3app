import Link from "next/link";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { useRouter } from "next/router";
import { readToken, removeToken } from "@/lib/authenticate";
import { useEffect, useState } from "react";

export default function MainNav() {
  const [token, setToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    setToken(readToken());
  }, []);

  function logout() {
    removeToken();
    setToken(null);
    router.push("/login");
  }

  return (
    <Navbar className="top-nav">
      <Container fluid className="nav-container">
        <Nav className="nav-left">
          <Navbar.Brand as="span" className="nav-name">
            Ishraq's Book App
          </Navbar.Brand>

          <Link href="/about" className="nav-custom-link">
            About
          </Link>
        </Nav>

        <Nav className="nav-right">
          {!token && (
            <Link href="/register" className="nav-custom-link">
              Register
            </Link>
          )}

          {token && (
            <NavDropdown
              title={token.userName}
              id="user-dropdown"
              align="end"
              className="user-dropdown"
            >
              <NavDropdown.Item as={Link} href="/favourites">
                Favourites
              </NavDropdown.Item>
              <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
            </NavDropdown>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}
