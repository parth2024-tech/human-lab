import { getBodyCascades } from "@/lib/repository";
import { BodyCascadeSimulator } from "@/components/simulator/BodyCascadeSimulator";

export const dynamic = "force-dynamic";

export default async function BodyCascadePage() {
  const cascades = await getBodyCascades();
  return <BodyCascadeSimulator cascades={cascades} />;
}
