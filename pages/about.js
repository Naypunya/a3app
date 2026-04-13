import Card from "react-bootstrap/Card";
import MainNav from "@/components/MainNav";
import BookDetails from "@/components/BookDetails";
import PageHeader from "@/components/PageHeader";

export async function getStaticProps() {
  const res = await fetch("https://openlibrary.org/works/OL453657W.json");
  const data = await res.json();

  return {
    props: {
      book: data,
    },
  };
}

export default function About({ book }) {
  return (
    <>
      <MainNav />

      <div className="container mt-4">
        <PageHeader text="About the Developer: Ishraq" />

        <Card>
          <Card.Body>
            <p>
              Hi! My name is Ishraq. This app uses the Open Library API
              with React, Next.js, SWR, and React-Bootstrap to search and view
              books.
            </p>

            <p>
              The book below is fetched at build time using{" "}
              <b>getStaticProps</b>.
            </p>

            <hr />

            <BookDetails book={book} showFavouriteBtn={false} />
          </Card.Body>
        </Card>
      </div>
    </>
  );
}
