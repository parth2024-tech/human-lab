import { getPillars } from "@/lib/repository";
import { StudioWorkspace } from "@/components/studio/StudioWorkspace";

export const dynamic = "force-dynamic";

export default async function StudioPage() {
  const pillars = await getPillars();
  return <StudioWorkspace pillars={pillars} />;
}
