import { useRouter } from "next/router";
import useSWR from "swr";
import BookDetails from "@/components/BookDetails";
import Error from "next/error";
import PageHeader from "@/components/PageHeader";
import MainNav from "@/components/MainNav";

const fetcher = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to load book details.");
  }
  return res.json();
};
export default function Work() {
  const router = useRouter();
  const { workId } = router.query;

  const { data, error, isLoading } = useSWR(
    router.isReady && workId
      ? `https://openlibrary.org/works/${workId}.json`
      : null,
    fetcher,
  );
  if (!router.isReady || isLoading) return null;

  if (error || !data) {
    return <Error statusCode={404} />;
  }

  return (
    <>
      <MainNav />
      <PageHeader text={data.title} />
      <BookDetails book={data} workId={workId} />
    </>
  );
}
