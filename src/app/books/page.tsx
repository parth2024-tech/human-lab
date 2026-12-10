import {
  getBooks,
  getCrossBookBridges,
  getLessons,
} from "@/lib/repository";
import { BooksHubClient } from "@/components/books/BooksHubClient";

export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const [books, bridges, lessons] = await Promise.all([
    getBooks(),
    getCrossBookBridges(),
    getLessons(),
  ]);

  return (
    <BooksHubClient books={books} bridges={bridges} lessons={lessons} />
  );
}
