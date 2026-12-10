import {
  getLessons,
  getLessonConnections,
  getPillars,
} from "@/lib/repository";
import { NeuralKnowledgeMap } from "@/components/map/NeuralKnowledgeMap";

export const dynamic = "force-dynamic";

export default async function ExploreMapPage() {
  const [pillars, lessons, connections] = await Promise.all([
    getPillars(),
    getLessons(),
    getLessonConnections(),
  ]);

  return (
    <NeuralKnowledgeMap
      pillars={pillars}
      lessons={lessons}
      connections={connections}
    />
  );
}
