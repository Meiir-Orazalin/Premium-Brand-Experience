export const apiVersion = "2025-02-19";
export function configuration() {
  const projectId =
      process.env.SANITY_PROJECT_ID ||
      process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset =
      process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET;
  if (
    !projectId ||
    !dataset ||
    !/^[-a-z0-9]+$/.test(projectId) ||
    !/^[-a-z0-9_]+$/.test(dataset)
  )
    throw new Error("Valid SANITY_PROJECT_ID and SANITY_DATASET are required.");
  return { projectId, dataset, apiVersion };
}
