import { useAtom } from "jotai";
import { Row, Col, Container } from "react-bootstrap";
import MainNav from "@/components/MainNav";
import PageHeader from "@/components/PageHeader";
import BookCard from "@/components/BookCard";
import { favouritesAtom } from "@/store";

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  if (!favouritesList) return null;

  if (favouritesList.length === 0) {
    return (
      <>
        <MainNav />
        <Container className="mt-4">
          <PageHeader
            text="Nothing Here"
            subtext="Try adding a book to the list"
          />
        </Container>
      </>
    );
  }

  return (
    <>
      <MainNav />
      <Container className="mt-4">
        <PageHeader text="Favourites" subtext="Your favourite books" />

        <Row className="gy-4">
          {favouritesList.map((workId) => (
            <Col lg={3} md={6} sm={12} key={workId}>
              <BookCard workId={workId} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}
