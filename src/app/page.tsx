import { getLessons, getPillars } from "@/lib/repository";
import { LibraryDashboard } from "@/components/library/LibraryDashboard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [pillars, lessons] = await Promise.all([getPillars(), getLessons()]);

  return <LibraryDashboard pillars={pillars} lessons={lessons} />;
}
