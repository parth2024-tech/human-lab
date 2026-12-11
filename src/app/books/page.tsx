import {
  getBooks,
  getCrossBookBridges,
  getLessons,
  getLessonConnections,
} from "@/lib/repository";
import { BooksHubClient } from "@/components/books/BooksHubClient";

export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const [books, bridges, lessons, connections] = await Promise.all([
    getBooks(),
    getCrossBookBridges(),
    getLessons(),
    getLessonConnections(),
  ]);

  return (
    <BooksHubClient
      books={books}
      bridges={bridges}
      lessons={lessons}
      connections={connections}
    />
  );
}
