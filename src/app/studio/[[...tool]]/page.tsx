import { configuration } from "@/sanity/config";
export default async function StudioPage() {
  if (
    !process.env.SANITY_PROJECT_ID &&
    !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  )
    return (
      <main style={{ padding: "4rem", fontFamily: "system-ui" }}>
        <h1>%M% Editorial Studio</h1>
        <p>Connect the development project and dataset to open the editor.</p>
      </main>
    );
  const { projectId, dataset } = configuration();
  const { Studio } = await import("@/sanity/studio");
  return <Studio projectId={projectId} dataset={dataset} />;
}
