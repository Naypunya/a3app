import { useAtom } from "jotai";
import { Row, Col, Container } from "react-bootstrap";
import { favouritesAtom } from "@/store";
import BookCard from "@/components/BookCard";
import MainNav from "@/components/MainNav";
import PageHeader from "@/components/PageHeader";

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  if (!favouritesList) return null;

  if (favouritesList.length > 0) {
    return (
      <>
        <MainNav />
        <Container className="mt-4">
          <PageHeader text="Favourites" subtext="Your favourite books" />

          <Row className="gy-4">
            {favouritesList.map((workId) => (
              <Col lg={3} md={6} key={workId}>
                <BookCard workId={workId} />
              </Col>
            ))}
          </Row>
        </Container>
      </>
    );
  }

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
