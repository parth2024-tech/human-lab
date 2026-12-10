import { notFound } from "next/navigation";
import { getBookBySlug, getLessons } from "@/lib/repository";
import { BookDetailClient } from "@/components/books/BookDetailClient";

export const dynamic = "force-dynamic";

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [book, allLessons] = await Promise.all([
    getBookBySlug(slug),
    getLessons(),
  ]);

  if (!book) {
    notFound();
  }

  const relatedLessons = allLessons.filter((l) =>
    book.related_lesson_slugs.includes(l.slug)
  );

  return <BookDetailClient book={book} relatedLessons={relatedLessons} />;
}
