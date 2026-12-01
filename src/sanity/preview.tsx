import { draftMode } from "next/headers";
export async function Preview({ exitLabel }: { exitLabel: string }) {
  if (process.env.CONTENT_SOURCE !== "sanity" || !(await draftMode()).isEnabled)
    return null;
  const { PreviewControls } = await import("./preview-controls");
  return (
    <>
      <PreviewControls />
      <form
        action="/api/draft/disable"
        method="post"
        style={{
          position: "fixed",
          bottom: 12,
          right: 12,
          zIndex: 10,
          background: "#241914",
          padding: 8,
        }}
      >
        <button type="submit">{exitLabel}</button>
      </form>
    </>
  );
}
