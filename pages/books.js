import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import useSWR from "swr";
import { Pagination, Table, Container } from "react-bootstrap";
import MainNav from "@/components/MainNav";
import { isAuthenticated } from "@/lib/authenticate";

const fetcher = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to load books.");
  }
  return res.json();
};

export default function Books() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setMounted(true);

    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    setAuthorized(true);
  }, [router]);

  const queryString = useMemo(() => {
    if (!router.isReady) return null;

    const qParts = Object.entries(router.query).map(([key, value]) => {
      const safeValue = Array.isArray(value) ? value[0] : value;
      return `${key}:${safeValue}`;
    });

    return qParts.length > 0 ? qParts.join(" AND ") : "author:Terry";
  }, [router.isReady, router.query]);

  useEffect(() => {
    setPage(1);
  }, [queryString]);

  const swrUrl =
    mounted && authorized && router.isReady && queryString
      ? `https://openlibrary.org/search.json?q=${encodeURIComponent(
          queryString,
        )}&page=${page}&limit=10`
      : null;

  const { data, error } = useSWR(swrUrl, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  if (!mounted || !authorized || !router.isReady) {
    return null;
  }

  const docs = data?.docs || [];

  const subtext =
    Object.keys(router.query).length > 0
      ? Object.keys(router.query)
          .map((key) => {
            const value = Array.isArray(router.query[key])
              ? router.query[key][0]
              : router.query[key];
            return `${key}: ${value}`;
          })
          .join(" | ")
      : "";

  function previous() {
    if (page > 1) {
      setPage((current) => current - 1);
    }
  }

  function next() {
    setPage((current) => current + 1);
  }

  return (
    <>
      <MainNav />

      <Container className="mt-4">
        <div className="books-header-box">
          <h1 className="books-title">Search Results</h1>
          <p className="books-subtitle">{subtext}</p>
        </div>

        {error ? (
          <p>Failed to load books.</p>
        ) : !data ? null : (
          <>
            <Table striped hover>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Published</th>
                </tr>
              </thead>
              <tbody>
                {docs.map((book) => {
                  const workId = book.key?.replace("/works/", "");

                  return (
                    <tr
                      key={book.key}
                      onClick={() => router.push(`/works/${workId}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td>{book.title}</td>
                      <td>{book.first_publish_year || "N/A"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>

            <Pagination>
              <Pagination.Prev onClick={previous} disabled={page === 1} />
              <Pagination.Item active>{page}</Pagination.Item>
              <Pagination.Next onClick={next} />
            </Pagination>
          </>
        )}
      </Container>
    </>
  );
}
