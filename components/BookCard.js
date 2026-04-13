import { Card } from "react-bootstrap";
import Link from "next/link";
import useSWR from "swr";
import Error from "next/error";

const fetcher = async (url) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to load book.");
  }

  return res.json();
};

export default function BookCard({ workId }) {
  const { data, error } = useSWR(
    workId ? `https://openlibrary.org/works/${workId}.json` : null,
    fetcher,
  );

  if (error) return <Error statusCode={404} />;
  if (!data) return null;

  const coverId = data?.covers?.[0];

  return (
    <Link href={`/works/${workId}`} className="text-decoration-none">
      <Card className="h-100">
        {coverId ? (
          <Card.Img
            variant="top"
            src={`https://covers.openlibrary.org/b/id/${coverId}-M.jpg`}
            alt={data.title}
          />
        ) : (
          <Card.Img
            variant="top"
            src="https://placehold.co/300x450?text=No+Cover"
            alt="No Cover"
          />
        )}

        <Card.Body>
          <Card.Title>{data.title}</Card.Title>
        </Card.Body>
      </Card>
    </Link>
  );
}
